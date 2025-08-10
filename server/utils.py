from sklearn.preprocessing import LabelEncoder
import pandas as pd
import numpy as np

def preprocess_data(dataset, independent_cols, dependent_col):
    """
    Preprocess the dataset for training a linear regression model.
    
    Args:
        dataset (pd.DataFrame): Input dataset
        independent_cols (list): List of independent variable column names
        dependent_col (str): Dependent variable column name
    
    Returns:
        X (pd.DataFrame): Preprocessed independent variables
        y (np.ndarray): Dependent variable
        encoders (dict): Dictionary of LabelEncoder objects for categorical columns
    """
    # Validate inputs
    if not all(col in dataset.columns for col in independent_cols + [dependent_col]):
        raise ValueError("One or more specified columns not found in dataset")
    
    # Select columns
    X = dataset[independent_cols].copy()
    y = dataset[dependent_col].copy()
    
    # Handle missing values
    for col in independent_cols:
        if X[col].dtype in ['int64', 'float64']:
            # Numeric columns: fill with mean
            X[col] = X[col].fillna(X[col].mean())
        else:
            # Categorical columns: fill with mode
            X[col] = X[col].fillna(X[col].mode()[0])
    
    if y.dtype in ['int64', 'float64']:
        y = y.fillna(y.mean())
    else:
        y = y.fillna(y.mode()[0])
    
    # Encode categorical variables
    encoders = {}
    for col in independent_cols:
        if X[col].dtype == 'object' or X[col].dtype.name == 'category' or X[col].dtype == 'string':
            # Convert all values to strings to ensure consistent encoding
            X[col] = X[col].astype(str)
            encoders[col] = LabelEncoder()
            X[col] = encoders[col].fit_transform(X[col])
    
    if y.dtype == 'object' or y.dtype.name == 'category' or y.dtype == 'string':
        # Convert to string for dependent variable if categorical
        y = y.astype(str)
        encoders[dependent_col] = LabelEncoder()
        y = encoders[dependent_col].fit_transform(y)
    
    # Ensure all data is numeric
    X = X.astype(float)
    y = y.astype(float)
    
    # Check for NaN or infinite values
    if X.isna().any().any() or np.any(~np.isfinite(X)):
        raise ValueError("Preprocessed X contains NaN or infinite values")
    if y.isna().any() or np.any(~np.isfinite(y)):
        raise ValueError("Preprocessed y contains NaN or infinite values")
    
    return X, y, encoders