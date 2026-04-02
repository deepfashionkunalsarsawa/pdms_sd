import { useEffect, useState } from "react";
import api from "../../services/api";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function PatientDetails() {
  const navigate = useNavigate(); 
  const { id } = useParams();
  const [data, setData] = useState(null);
  // const [tab, setTab] = useState("appointments");

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    const res = await api.get(`/admin/patients/${id}`);
    setData(res.data);
  };

  if (!data) return <p>Loading...</p>;

  const { patient, appointments, diagnosis_data } = data;

  return (
    <div>
      <button
        onClick={() => navigate("/admin")}
        className="mb-4 bg-white px-4 py-2 rounded-lg font-bold text-grey-800 shadow hover:bg-gray-100 "
      >
       Back
      </button>


      {/* Top Info */}
      {/* <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h1 className="text-xl font-bold">
          {patient.name} ({patient.patient_code})
        </h1>

        <p>Phone: {patient.phone}</p>
        <p>Email: {patient.email}</p>
        <p>Address: {patient.address}</p>
      </div> */}

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h1 className="text-xl font-bold mb-2">
          {patient.name} ({patient.patient_code})
        </h1>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <p><b>Phone:</b> {patient.phone}</p>
          <p><b>DOB:</b> {patient.dob}</p>

          <p><b>Address:</b> {patient.address}</p>
          <p><b>Gender:</b> {patient.gender}</p>

          <p><b>Blood Group:</b> {patient.blood_group}</p>
          <p><b>Marital Status:</b> {patient.marital_status}</p>

          <p><b>Insurance:</b> {patient.insurance}</p>

          <p><b>Emergency Contact:</b> {patient.emergency_contact}</p>
        </div>
      </div>


      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">

        <div className="bg-blue-500 text-white p-4 rounded">
          <p>Total Appointments</p>
          <h2 className="text-xl">{appointments.length}</h2>
        </div>

        <div className="bg-green-500 text-white p-4 rounded">
          <p>Total Prescriptions</p>
          <h2 className="text-xl">
            {diagnosis_data.reduce((acc, d) => acc + d.prescriptions.length, 0)}
          </h2>
        </div>

        <div className="bg-purple-500 text-white p-4 rounded">
          <p>Diagnoses</p>
          <h2 className="text-xl">{diagnosis_data.length}</h2>
        </div>

        <div className="bg-red-500 text-white p-4 rounded">
          <p>Last Condition</p>
          <h2 className="text-sm">
            {diagnosis_data[0]?.diagnosis?.diagnosis_text || "N/A"}
          </h2>
        </div>

      </div>

      {/* Tabs */}
      <div className="bg-white p-6 rounded-xl shadow">

        {/* <div className="flex gap-4 mb-4">
          <button onClick={() => setTab("appointments")} className="tab">Appointments</button>
          <button onClick={() => setTab("prescriptions")} className="tab">Prescriptions</button>
          <button onClick={() => setTab("medicines")} className="tab">Medicines</button>
        </div> */}

        {/* Appointments */}
        {/* {tab === "appointments" && (
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th>Date</th>
                <th>Doctor</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a.id} className="border-b">
                  <td>{a.date}</td>
                  <td>{a.doctor_id}</td>
                  <td>{a.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )} */}

        {/* Prescriptions */}
        {/* {tab === "prescriptions" && (
          <div>
            {diagnosis_data.map((d, i) => (
              <div key={i} className="mb-4 border-b pb-2">
                <p><b>{d.diagnosis.diagnosis_text}</b></p>

                {d.prescriptions.map((p, j) => (
                  <p key={j}>💊 {p.medicine_name} ({p.dosage})</p>
                ))}
              </div>
            ))}
          </div>
        )} */}

        {/* Medicines */}
        {/* {tab === "medicines" && (
          <div>
            {diagnosis_data.flatMap(d => d.prescriptions).map((p, i) => (
              <p key={i}>💊 {p.medicine_name}</p>
            ))}
          </div>
        )} */}
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="font-semibold mb-3">Appointments</h2>

          {appointments.map(a => (
            <div key={a.id} className="border-b py-2">
              <p><b>Date:</b> {a.date}</p>
              <p><b>Doctor ID:</b> {a.doctor_id}</p>
              <p><b>Status:</b> {a.status}</p>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="font-semibold mb-3">Prescriptions</h2>

          {diagnosis_data.map((d, i) => (
            <div key={i} className="border-b py-3">

              <p className="text-sm text-gray-500">
                {new Date(d.diagnosis.created_at).toLocaleDateString()}
              </p>

              <p><b>Diagnosis:</b> {d.diagnosis.diagnosis_text}</p>

              {d.diagnosis.allergies && (
                <p className="text-red-500">
                  Allergy: {d.diagnosis.allergies}
                </p>
              )}

            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <h2 className="font-semibold mb-3">Medicines</h2>

          {diagnosis_data.map((d, i) => (
            <div key={i} className="border-b py-3">

              <p className="text-sm text-gray-500">
                {new Date(d.diagnosis.created_at).toLocaleDateString()}
              </p>

              {d.prescriptions.map((p, j) => (
                <p key={j}>
                  💊 {p.medicine_name} ({p.type})
                </p>
              ))}

            </div>
          ))}
        </div>




      </div>

    </div>
  );
}

export default PatientDetails;