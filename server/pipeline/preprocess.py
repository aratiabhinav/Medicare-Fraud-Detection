import joblib
import pandas as pd

label_encoders = joblib.load("models/label_encoders.joblib")

def preprocess(df):
    df = df.copy()

    df = df.drop(columns=["ClaimID","PatientID","ProviderID"], errors='ignore')

    for col in ["ServiceCode","Gender","State"]:
        le = label_encoders[col]
        df[col] = df[col].apply(
            lambda x: le.transform([x])[0] if x in le.classes_ else 0
        )

    return df