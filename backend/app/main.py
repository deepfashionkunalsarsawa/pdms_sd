from fastapi import FastAPI
from app.routes import auth
from app.database import Base, engine
from app.models import user
from app.models import patient
from app.models import appointment
from app.models import diagnosis, prescription
from app.models import medicine

app = FastAPI()
from app.routes import patient
from app.routes import appointment
from app.routes import diagnosis

from app.routes import medicine

from app.routes import admin
from app.routes import dashboard
from fastapi.middleware.cors import CORSMiddleware






Base.metadata.create_all(bind=engine)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(patient.router, prefix="/patients", tags=["Patients"])
app.include_router(appointment.router, prefix="/appointments", tags=["Appointments"])
app.include_router(diagnosis.router, prefix="/diagnosis", tags=["Diagnosis"])

app.include_router(medicine.router, prefix="/medicines", tags=["Medicines"])

app.include_router(admin.router, prefix="/admin", tags=["Admin"])
app.include_router(dashboard.router, prefix="/dashboard")








@app.get("/")
def home():
    return {"message": "PDMS Backend Running 🚀"}


