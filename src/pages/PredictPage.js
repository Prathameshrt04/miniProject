import { useState, useEffect } from 'react';
import axios from 'axios';
import { Upload, BarChart2, ChevronDown } from 'lucide-react';
import CustomModal from '../components/CustomModal';
import Loading from '../components/Loading';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import '../styles/PredictPage.css';

const PredictPage = () => {
  const [file, setFile] = useState(null);
  const [columns, setColumns] = useState([]);
  const [independentVars, setIndependentVars] = useState([]);
  const [dependentVar, setDependentVar] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modelTrained, setModelTrained] = useState(false);
  const [loading, setLoading] = useState(false);
  const [inputValues, setInputValues] = useState({});
  const [prediction, setPrediction] = useState(null);
  const [graphData, setGraphData] = useState({});
  const [selectedGraphVar, setSelectedGraphVar] = useState('');
  const [encodingInfo, setEncodingInfo] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('modelTrained state changed:', modelTrained);
  }, [modelTrained]);

  const handleFileUpload = async (e) => {
    const uploadedFile = e.target.files[0];
    setFile(uploadedFile);
    const formData = new FormData();
    formData.append('file', uploadedFile);

    try {
      const res = await axios.post('http://localhost:5050/upload', formData);
      setColumns(res.data.columns);
      setShowModal(true);
      console.log('Uploaded columns:', res.data.columns);
    } catch (err) {
      alert('Error uploading file: ' + err.message);
      console.error('Upload error:', err);
    }
  };

  const handleTrainModel = async () => {
    if (!independentVars.length || !dependentVar) {
      alert('Please select independent and dependent variables.');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5050/train', {
        independent: independentVars,
        dependent: dependentVar,
      });
      setModelTrained(true);
      setEncodingInfo(res.data.encoding_info || {});
      setLoading(false);
      console.log('Training response:', res.data);
      alert('Model trained successfully!');
    } catch (err) {
      setLoading(false);
      alert('Error training model: ' + err.message);
      console.error('Train error:', err);
    }
  };

  const handlePredict = async () => {
    setError(null);
    const sanitizedInputs = {};
    for (const [key, value] of Object.entries(inputValues)) {
      sanitizedInputs[key] = String(value).trim();
    }
    console.log('Sending predict request with inputs:', sanitizedInputs);

    try {
      const res = await axios.post('http://localhost:5050/predict', { inputs: sanitizedInputs });
      console.log('Predict response:', res.data);
      setPrediction(res.data.prediction);
      setGraphData(res.data.graphData || {});
      setSelectedGraphVar(independentVars[0] || '');
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message;
      setError(errorMsg);
      console.error('Predict error:', err.response?.data || err);
      alert('Prediction failed: ' + errorMsg);
    }
  };

  const validateInput = (varName, value) => {
    if (value === '' || isNaN(value)) return 'Please enter a valid number.';
    const num = parseFloat(value);
    if (num < 0) return 'Value cannot be negative.';
    if (num > 1000000) return 'Value is too extreme.';
    if (encodingInfo[varName]) {
      const validValues = Object.values(encodingInfo[varName]).map(Number);
      if (!validValues.includes(num)) {
        return `Enter a valid encoded value: ${Object.entries(encodingInfo[varName])
          .map(([k, v]) => `${k}=${v}`)
          .join(', ')}`;
      }
    }
    return '';
  };

  const getGraphExample = () => {
    if (!selectedGraphVar || !graphData[selectedGraphVar] || !graphData[selectedGraphVar].length) {
      return 'No data available for the selected variable.';
    }
    const midPoint = graphData[selectedGraphVar][Math.floor(graphData[selectedGraphVar].length / 2)];
    return `For example, if ${selectedGraphVar} is ${midPoint.x}, the predicted price is ${midPoint.y}.`;
  };

  const availableDependentOptions = columns.filter((col) => !independentVars.includes(col));

  return (
    <main className="predict-page">
      <div className="header-section">
        <h1 className="page-title">Predict House Prices</h1>
        <p className="page-subtitle">Upload a CSV file, select variables, train the model, and predict house prices with ease.</p>
      </div>

      <section className="upload-section">
        <div className="section-header">
          <Upload size={28} className="section-icon" />
          <h2 className="section-title">Upload Your Dataset</h2>
        </div>
        <label className="upload-label">Choose a CSV file</label>
        <input
          type="file"
          accept=".csv"
          onChange={handleFileUpload}
          className="upload-input"
        />
      </section>

      {loading && <Loading />}

      {modelTrained && (
        <section className="prediction-section">
          <div className="prediction-card">
            <div className="section-header">
              <BarChart2 size={28} className="section-icon" />
              <h2 className="section-title">Enter Independent Variables</h2>
            </div>
            {independentVars.map((varName) => (
              <div key={varName} className="input-group">
                <label className="input-label">
                  {varName}
                  {encodingInfo[varName] && (
                    <span className="input-hint">
                      (Enter encoded value: {Object.entries(encodingInfo[varName])
                        .map(([key, val]) => `${key}=${val}`)
                        .join(', ')})
                    </span>
                  )}
                </label>
                <input
                  type="number"
                  step={encodingInfo[varName] ? 1 : 'any'}
                  value={inputValues[varName] || ''}
                  onChange={(e) =>
                    setInputValues((prev) => ({ ...prev, [varName]: e.target.value }))
                  }
                  className={`input-field ${validateInput(varName, inputValues[varName] || '') ? 'input-error' : ''
                    }`}
                />
                {validateInput(varName, inputValues[varName] || '') && (
                  <p className="error-message">
                    {validateInput(varName, inputValues[varName] || '')}
                  </p>
                )}
              </div>
            ))}
            <button
              onClick={handlePredict}
              disabled={independentVars.some((v) => !!validateInput(v, inputValues[v] || ''))}
              className="predict-button"
            >
              Predict Price
            </button>
          </div>

          <div className="result-card">
            {error ? (
              <p className="error-message">Error: {error}</p>
            ) : prediction !== null ? (
              <>
                <h3 className="result-title">Predicted Price: {prediction.toFixed(0)}</h3>
                <h4 className="graph-title">Understanding the Graph</h4>
                <p className="graph-description">
                  This graph shows the linear regression line for the selected independent variable versus the house price ({dependentVar}). The x-axis is the independent variable, and the y-axis is the price. The line shows the model’s prediction trend. {getGraphExample()}
                </p>
                <div className="dropdown-container">
                  <span className="dropdown-label">Select variable:</span>
                  <div className="dropdown">
                    <button className="dropdown-toggle">
                      {selectedGraphVar || 'Select Variable'}
                      <ChevronDown size={16} className="dropdown-icon" />
                    </button>
                    <div className="dropdown-menu">
                      {independentVars.map((varName) => (
                        <button
                          key={varName}
                          onClick={() => setSelectedGraphVar(varName)}
                          className="dropdown-item"
                        >
                          {varName}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                {selectedGraphVar && graphData[selectedGraphVar] ? (
                  <LineChart
                    key={selectedGraphVar}
                    width={800}
                    height={500}
                    data={graphData[selectedGraphVar]}
                    className="graph"
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="x"
                      label={{ value: selectedGraphVar, position: 'bottom' }}
                      tickFormatter={(value) => Math.round(value)}
                    />
                    <YAxis
                      label={{ value: dependentVar, angle: -90, position: 'insideLeft' }}
                      tickFormatter={(value) => Math.round(value)}
                    />
                    <Tooltip formatter={(value) => Math.round(value)} />
                    <Legend />
                    <Line type="monotone" dataKey="y" stroke="#8884d8" />
                  </LineChart>
                ) : (
                  <p className="graph-description">No graph data available for {selectedGraphVar || 'the selected variable'}.</p>
                )}
              </>
            ) : (
              <p className="graph-description">Click "Predict Price" to see the prediction and graph.</p>
            )}
          </div>
        </section>
      )}

      <CustomModal show={showModal} handleClose={() => setShowModal(false)} title="Select Variables">
        <p className="modal-description">
          <strong>Independent Variables</strong>: Features that affect the prediction (e.g., size, bedrooms).<br />
          <strong>Dependent Variable</strong>: What you want to predict (e.g., price).
        </p>
        <div className="modal-content">
          <div className="dropdown">
            <button className="dropdown-toggle">
              Select Independent Variables
              <ChevronDown size={16} className="dropdown-icon" />
            </button>
            <div className="dropdown-menu">
              {columns.map((col) => (
                <label key={col} className="checkbox-item">
                  <input
                    type="checkbox"
                    checked={independentVars.includes(col)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setIndependentVars([...independentVars, col]);
                      } else {
                        setIndependentVars(independentVars.filter((v) => v !== col));
                      }
                    }}
                    className="checkbox-input"
                  />
                  {col}
                </label>
              ))}
            </div>
          </div>

          <div className="dropdown">
            <button className="dropdown-toggle">
              Select Dependent Variable
              <ChevronDown size={16} className="dropdown-icon" />
            </button>
            <div className="dropdown-menu">
              {availableDependentOptions.map((col) => (
                <button
                  key={col}
                  onClick={() => setDependentVar(col)}
                  className={`dropdown-item ${dependentVar === col ? 'active' : ''}`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleTrainModel} className="train-button">
            Train Model
          </button>
        </div>
      </CustomModal>
    </main>
  );
};

export default PredictPage;