from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import joblib

#load model
model = joblib.load("./../model/bankruptcy_pipeline.pkl")


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]

)

#Input schema
class BankData(BaseModel):
    roa:float
    roe:float
    npl:float
    car:float
    debt_ratio:float
    profit_margin:float
    total_assets:float
    shareholder_equity:float
    net_profit:float

@app.post("/predict")
def predict(data: BankData):
    values = np.array([[
        data.roa,
        data.roe,
        data.npl,
        data.car,
        data.debt_ratio,
        data.profit_margin,
        data.total_assets,
        data.shareholder_equity,
        data.net_profit
    ]])

  

    prediction = model.predict(values)[0]
    probability = model.predict_proba(values)[0][1]

    return {
        "prediction":int(prediction),
        "bankruptcy_probability":float(probability)
    }