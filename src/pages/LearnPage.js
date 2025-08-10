import { useEffect } from 'react';
import { Brain, TrendingUp, BarChart, Info, BookOpen, AlertTriangle } from 'lucide-react';
import '../styles/LearnPage.css';

const LearnPage = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <main className="learn-page">
      {/* Header Section */}
      <div className="header-section">
        <h1 className="page-title">Master Linear Regression</h1>
        <p className="page-subtitle animate-on-scroll">
          Linear regression is a cornerstone of data science and machine learning, used to model relationships between variables and predict numeric outcomes. Whether you're estimating house prices or analyzing trends, this guide will take you from beginner to proficient with detailed explanations, examples, and practical insights.
        </p>
      </div>

      {/* Content Sections */}
      <div className="content-sections">
        {/* What is Linear Regression */}
        <section className="section-card animate-on-scroll">
          <div className="section-header">
            <Brain size={28} className="section-icon" />
            <h2 className="section-title">What is Linear Regression?</h2>
          </div>
          <p className="section-text">
            Linear regression is a statistical method that models the relationship between a dependent variable (the outcome you want to predict, like house prices) and one or more independent variables (features like house size or number of bedrooms) by fitting a straight line to the data. The line represents the best possible prediction based on the input features.
          </p>
          <p className="section-text">
            The equation for a simple linear regression (one feature) is:
          </p>
          <code className="code-block">
            Y = mX + b
          </code>
          <ul className="list">
            <li><strong>Y</strong>: The predicted value (e.g., house price).</li>
            <li><strong>X</strong>: The input feature (e.g., house size in square feet).</li>
            <li><strong>m</strong>: The slope, representing the change in Y for a unit increase in X.</li>
            <li><strong>b</strong>: The intercept, the value of Y when X is 0.</li>
          </ul>
          <p className="section-text">
            For multiple linear regression (multiple features), the equation becomes:
          </p>
          <code className="code-block">
            Y = b₀ + b₁X₁ + b₂X₂ + ... + bₙXₙ
          </code>
          <p className="section-text">
            Here, each <strong>Xᵢ</strong> is a feature (e.g., size, bedrooms, age), and <strong>bᵢ</strong> is its corresponding coefficient, indicating its impact on Y.
          </p>
          <div className="example-box">
            <h3 className="example-title">Example: Predicting House Prices</h3>
            <p className="section-text">
              Suppose you have data on house sizes (in sq ft) and their prices. Linear regression finds the line that best fits this data, allowing you to predict the price of a new house based on its size. For instance, if the model learns <code>m = 150</code> and <code>b = 30000</code>, a 2000 sq ft house would have a predicted price of:
            </p>
            <code className="code-block">
              Y = 150 * 2000 + 30000 = 330,000
            </code>
          </div>
        </section>

        {/* How Does It Work */}
        <section className="section-card animate-on-scroll delay-100">
          <div className="section-header">
            <TrendingUp size={28} className="section-icon" />
            <h2 className="section-title">How Does Linear Regression Work?</h2>
          </div>
          <p className="section-text">
            Linear regression works by finding the line that minimizes the "error" between the actual data points and the predicted values on the line. The error for each data point is the vertical distance from the point to the line, known as the residual. The most common method to minimize these errors is called <strong>Ordinary Least Squares (OLS)</strong>.
          </p>
          <p className="section-text">
            OLS minimizes the sum of the squared residuals:
          </p>
          <code className="code-block">
            Minimize Σ(Yᵢ - Ŷᵢ)²
          </code>
          <p className="section-text">
            Where <strong>Yᵢ</strong> is the actual value, and <strong>Ŷᵢ</strong> is the predicted value for the i-th data point.
          </p>
          <div className="sub-section">
            <h3 className="subsection-title">Steps in Linear Regression</h3>
            <ol className="list ordered">
              <li><strong>Data Collection</strong>: Gather data with input features (X) and outcomes (Y).</li>
              <li><strong>Model Training</strong>: Use OLS to calculate the optimal slope (m) and intercept (b).</li>
              <li><strong>Prediction</strong>: Apply the learned equation to new data to predict Y.</li>
              <li><strong>Evaluation</strong>: Assess the model’s accuracy using metrics like Mean Squared Error (MSE) or R².</li>
            </ol>
          </div>
          <div className="example-box">
            <h3 className="example-title">Example: Training a Model</h3>
            <p className="section-text">
              Given a dataset of house sizes (1000, 1500, 2000 sq ft) and prices ($200K, $275K, $350K), linear regression calculates the best-fitting line. Suppose it finds <code>m = 150</code> and <code>b = 50000</code>. For a new house of 1800 sq ft, the predicted price is:
            </p>
            <code className="code-block">
              Y = 150 * 1800 + 50000 = 320,000
            </code>
          </div>
          <p className="section-text">
            The model also provides metrics like R², which measures how well the line explains the data (closer to 1 is better).
          </p>
        </section>

        {/* Why Linear Regression */}
        <section className="why-section animate-on-scroll delay-200">
          <div className="why-card">
            <div className="section-header">
              <BarChart size={24} className="section-icon" />
              <h3 className="subsection-title">Why Use Linear Regression?</h3>
            </div>
            <ul className="list">
              <li><strong>Simplicity</strong>: Easy to understand, implement, and explain to non-technical stakeholders.</li>
              <li><strong>Interpretability</strong>: Coefficients (bᵢ) show the impact of each feature on the outcome.</li>
              <li><strong>Efficiency</strong>: Fast to train, even on large datasets.</li>
              <li><strong>Baseline Model</strong>: A great starting point to compare with more complex models.</li>
            </ul>
          </div>
          <div className="why-card">
            <div className="section-header">
              <Info size={24} className="section-icon" />
              <h3 className="subsection-title">Why Linear Regression for HomeGenie?</h3>
            </div>
            <p className="section-text">
              For HomeGenie, we chose linear regression because it’s ideal for educational purposes and practical applications. House price data often shows roughly linear relationships (e.g., larger houses cost more), making it a good fit. Its transparency helps users understand how features like size or location influence predictions, and its speed ensures a smooth user experience.
            </p>
          </div>
        </section>

        {/* Assumptions of Linear Regression */}
        <section className="section-card animate-on-scroll delay-300">
          <div className="section-header">
            <BookOpen size={28} className="section-icon" />
            <h2 className="section-title">Assumptions of Linear Regression</h2>
          </div>
          <p className="section-text">
            Linear regression relies on several assumptions. Violating these can lead to inaccurate predictions or misleading interpretations.
          </p>
          <ul className="list">
            <li>
              <strong>Linearity</strong>: The relationship between X and Y is linear.{' '}
              <em className="list-note">Check with scatter plots.</em>
            </li>
            <li>
              <strong>Independence</strong>: Observations are independent of each other.{' '}
              <em className="list-note">Avoid time-series data without adjustments.</em>
            </li>
            <li>
              <strong>Homoscedasticity</strong>: The residuals have constant variance across all values of X.{' '}
              <em className="list-note">Check residual plots.</em>
            </li>
            <li>
              <strong>Normality</strong>: Residuals are normally distributed (mainly for inference).{' '}
              <em className="list-note">Use histograms or Q-Q plots.</em>
            </li>
            <li>
              <strong>No Multicollinearity</strong>: In multiple regression, features should not be highly correlated.{' '}
              <em className="list-note">Check with correlation matrices.</em>
            </li>
          </ul>
          <div className="example-box">
            <h3 className="example-title">Checking Assumptions</h3>
            <p className="section-text">
              For house price data, plot house size (X) vs. price (Y) to confirm linearity. If the scatter plot shows a curve, consider polynomial regression. Check residuals for constant variance and normality to ensure the model is reliable.
            </p>
          </div>
        </section>

        {/* Evaluating the Model */}
        <section className="section-card animate-on-scroll delay-400">
          <div className="section-header">
            <BarChart size={28} className="section-icon" />
            <h2 className="section-title">Evaluating Linear Regression Models</h2>
          </div>
          <p className="section-text">
            To determine how well a linear regression model performs, we use several metrics:
          </p>
          <ul className="list">
            <li>
              <strong>Mean Squared Error (MSE)</strong>: Average of squared residuals. Lower is better.
              <code className="code-block inline">
                MSE = (1/n) Σ(Yᵢ - Ŷᵢ)²
              </code>
            </li>
            <li>
              <strong>Root Mean Squared Error (RMSE)</strong>: Square root of MSE, in the same units as Y.
              <code className="code-block inline">
                RMSE = √MSE
              </code>
            </li>
            <li>
              <strong>R-squared (R²)</strong>: Proportion of variance in Y explained by the model (0 to 1). Higher is better.
            </li>
            <li>
              <strong>Adjusted R²</strong>: Adjusts R² for the number of features, penalizing overly complex models.
            </li>
          </ul>
          <div className="example-box">
            <h3 className="example-title">Example: Model Evaluation</h3>
            <p className="section-text">
              Suppose your model predicts house prices with an RMSE of $20,000 and an R² of 0.85. This means predictions are off by $20,000 on average, and 85% of the price variability is explained by the model. If adding a feature (e.g., age) increases R² slightly but lowers Adjusted R², it may not be worth including.
            </p>
          </div>
        </section>

        {/* Limitations and Challenges */}
        <section className="section-card animate-on-scroll delay-500">
          <div className="section-header">
            <AlertTriangle size={28} className="section-icon" />
            <h2 className="section-title">Limitations and Challenges</h2>
          </div>
          <p className="section-text">
            While linear regression is powerful, it has limitations:
          </p>
          <ul className="list">
            <li>
              <strong>Assumes Linearity</strong>: Non-linear relationships require other models like polynomial regression.{' '}
              <em className="list-note">Solution: Transform features or use non-linear models.</em>
            </li>
            <li>
              <strong>Sensitive to Outliers</strong>: Extreme values can skew the line.{' '}
              <em className="list-note">Solution: Remove or transform outliers.</em>
            </li>
            <li>
              <strong>Overfitting Risk</strong>: Too many features can lead to overfitting, especially with small datasets.{' '}
              <em className="list-note">Solution: Use Ridge/Lasso regression.</em>
            </li>
            <li>
              <strong>Assumption Violations</strong>: Violating assumptions (e.g., non-constant variance) reduces reliability.{' '}
              <em className="list-note">Solution: Validate assumptions or preprocess data.</em>
            </li>
          </ul>
          <div className="example-box">
            <h3 className="example-title">Example: Handling Outliers</h3>
            <p className="section-text">
              If a dataset includes a 10,000 sq ft house priced at $10M, it could distort the model. Removing it or using a log transformation on prices can stabilize the fit.
            </p>
          </div>
        </section>

        {/* Other Regression Models */}
        <section className="section-card animate-on-scroll delay-600">
          <div className="section-header">
            <BarChart size={28} className="section-icon" />
            <h2 className="section-title">Other Regression Models</h2>
          </div>
          <p className="section-text">
            Linear regression is a starting point, but other models may be better suited depending on the data:
          </p>
          <ul className="list">
            <li>
              <strong>Polynomial Regression</strong>: Fits a curved line for non-linear relationships.{' '}
              <em className="list-note">Use when scatter plots show curvature, but beware of overfitting.</em>
            </li>
            <li>
              <strong>Logistic Regression</strong>: Predicts probabilities for categorical outcomes (e.g., buy/don’t buy).{' '}
              <em className="list-note">Use for classification, not numeric prediction.</em>
            </li>
            <li>
              <strong>Ridge Regression</strong>: Adds L2 regularization to penalize large coefficients, reducing overfitting.{' '}
              <em className="list-note">Use when features are correlated.</em>
            </li>
            <li>
              <strong>Lasso Regression</strong>: Adds L1 regularization, which can set some coefficients to zero, selecting features.{' '}
              <em className="list-note">Use for feature selection.</em>
            </li>
            <li>
              <strong>Decision Tree Regression</strong>: Models complex, non-linear relationships using tree-based splits.{' '}
              <em className="list-note">Use for highly non-linear data, but less interpretable.</em>
            </li>
          </ul>
          <div className="example-box">
            <h3 className="example-title">When to Switch Models</h3>
            <p className="section-text">
              If house price data shows a non-linear trend (e.g., prices plateau for very large houses), try polynomial regression. If features like size and bedrooms are highly correlated, Ridge regression can stabilize the model.
            </p>
          </div>
        </section>

        {/* Practical Tips for Implementation */}
        <section className="section-card animate-on-scroll delay-700">
          <div className="section-header">
            <BookOpen size={28} className="section-icon" />
            <h2 className="section-title">Practical Tips for Implementation</h2>
          </div>
          <p className="section-text">
            Building a robust linear regression model requires careful preparation and validation:
          </p>
          <ul className="list">
            <li>
              <strong>Data Preprocessing</strong>: Clean missing values, encode categorical variables, and scale features (e.g., standardize X to have mean 0 and variance 1).
            </li>
            <li>
              <strong>Feature Selection</strong>: Choose relevant features using domain knowledge or techniques like correlation analysis.
            </li>
            <li>
              <strong>Cross-Validation</strong>: Split data into training and testing sets (e.g., 80/20) to assess generalization.
            </li>
            <li>
              <strong>Visualize Results</strong>: Plot predictions vs. actuals or residuals to diagnose issues.
            </li>
            <li>
              <strong>Iterate</strong>: Test different feature combinations or transformations to improve performance.
            </li>
          </ul>
          <div className="example-box">
            <h3 className="example-title">Example: Preprocessing Data</h3>
            <p className="section-text">
              For house price prediction, fill missing bedroom counts with the median, encode the neighborhood as dummy variables, and standardize size to ensure fair weighting in the model.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default LearnPage;