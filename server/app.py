from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import LabelEncoder
import os
from utils import preprocess_data

app = Flask(__name__)
CORS(app)

dataset = None
model = None
independent_cols = []
dependent_col = None
label_encoders = {}
preprocessed_X = None  # Store preprocessed training data

@app.route('/upload', methods=['POST'])
def upload_file():
    global dataset, model, independent_cols, dependent_col, label_encoders, preprocessed_X
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400
    
    file = request.files['file']
    if not file.filename.endswith('.csv'):
        return jsonify({'error': 'Please upload a CSV file'}), 400
    
    file_path = os.path.join('data', 'uploaded_dataset.csv')
    file.save(file_path)
    
    try:
        # Reset global state
        dataset = pd.read_csv(file_path)
        model = None
        independent_cols = []
        dependent_col = None
        label_encoders = {}
        preprocessed_X = None
        
        columns = dataset.columns.tolist()
        return jsonify({'columns': columns})
    except Exception as e:
        return jsonify({'error': f'Error reading CSV: {str(e)}'}), 500
       
@app.route('/train', methods=['POST'])
def train_model():
    global dataset, model, independent_cols, dependent_col, label_encoders, preprocessed_X
    if dataset is None:
        return jsonify({'error': 'No dataset uploaded'}), 400
    
    data = request.get_json()
    independent_cols = data.get('independent', [])
    dependent_col = data.get('dependent', '')
    
    if not independent_cols or not dependent_col:
        return jsonify({'error': 'Independent and dependent variables required'}), 400
    
    if dependent_col not in dataset.columns or not all(col in dataset.columns for col in independent_cols):
        return jsonify({'error': 'Invalid column names'}), 400
    
    try:
        X, y, encoders = preprocess_data(dataset, independent_cols, dependent_col)
        label_encoders = encoders
        preprocessed_X = X  # Store preprocessed X for graph generation
        
        # Convert encoder classes to strings to avoid float/str comparison issues
        encoding_info = {
            col: {str(key): int(value) for key, value in zip(enc.classes_, range(len(enc.classes_)))}
            for col, enc in label_encoders.items()
        }
        
        app.logger.info(f"Training with X shape: {X.shape}, y shape: {y.shape}")
        app.logger.info(f"X columns: {X.columns.tolist()}")
        app.logger.info(f"Sample X data: {X.head().to_dict()}")
        app.logger.info(f"Sample y data: {y[:5]}")
        
        model = LinearRegression()
        model.fit(X, y)
        return jsonify({'message': 'Model trained successfully', 'encoding_info': encoding_info})
    except Exception as e:
        app.logger.error(f"Training failed: {str(e)}", exc_info=True)
        return jsonify({'error': f'Error training model: {str(e)}'}), 500
        
@app.route('/predict', methods=['POST'])
def predict():
    global model, independent_cols, dependent_col, label_encoders, dataset, preprocessed_X
    if model is None or dataset is None or preprocessed_X is None:
        return jsonify({'error': 'Model not trained or no dataset'}), 400
    
    data = request.get_json()
    inputs = data.get('inputs', {})
    app.logger.info(f'Received inputs: {inputs}')
    
    if not all(col in inputs for col in independent_cols):
        return jsonify({'error': 'Missing input values for independent variables'}), 400
    
    # Prepare input data
    input_data = {}
    for col in independent_cols:
        if col not in inputs:
            return jsonify({'error': f'Missing value for {col}'}), 400
        value = inputs[col]
        if not isinstance(value, (int, float, str)) or (isinstance(value, str) and not value.strip()):
            return jsonify({'error': f'Invalid input for {col}: must be a number or numeric string'}), 400
        try:
            if col in label_encoders:
                encoded_val = float(value)
                if encoded_val not in range(len(label_encoders[col].classes_)):
                    # Use string keys for error message
                    valid_mappings = {str(k): v for k, v in zip(label_encoders[col].classes_, range(len(label_encoders[col].classes_)))}
                    return jsonify({
                        'error': f'Invalid encoded value for {col}. Expected one of: {list(valid_mappings.values())} (e.g., {", ".join(f"{k}={v}" for k, v in valid_mappings.items())})'
                    }), 400
                input_data[col] = encoded_val
            else:
                input_data[col] = float(value)
        except (ValueError, TypeError):
            return jsonify({
                'error': f'Invalid input for {col}: must be a {"number" if col not in label_encoders else "valid encoded number (e.g., 0, 1)"}'
            }), 400
    
    input_df = pd.DataFrame([input_data], columns=independent_cols)
    app.logger.info(f'Input DataFrame: {input_df.to_dict()}')
    
    try:
        prediction = model.predict(input_df)[0]
        graph_data = {}
        for col in independent_cols:
            X_vals = preprocessed_X[col].values  # Use preprocessed data
            X_range = np.linspace(min(X_vals), max(X_vals), 10)
            X_input = pd.DataFrame(np.zeros((10, len(independent_cols))), columns=independent_cols)
            X_input[col] = X_range
            
            for other_col in independent_cols:
                if other_col != col:
                    X_input[other_col] = preprocessed_X[other_col].mean()
            
            y_pred = model.predict(X_input)
            graph_data[col] = [{'x': round(float(x)), 'y': round(float(y))} for x, y in zip(X_range, y_pred)]
        
        return jsonify({'prediction': float(prediction), 'graphData': graph_data})
    except Exception as e:
        app.logger.error(f'Prediction error: {str(e)}')
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500
    
if __name__ == '__main__':
    if not os.path.exists('data'):
        os.makedirs('data')
    app.run(debug=True, host='0.0.0.0', port=5050) 