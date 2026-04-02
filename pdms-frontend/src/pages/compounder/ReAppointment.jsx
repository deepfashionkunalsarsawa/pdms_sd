import { useState } from "react";
import api from "../../services/api";
import { useParams, useNavigate } from "react-router-dom";

function ReAppointment() {
  const navigate = useNavigate(); 
  const [code, setCode] = useState("");
  const [patient, setPatient] = useState(null);
  const [lastData, setLastData] = useState(null);
  const [history, setHistory] = useState([]);
  const [appointment, setAppointment] = useState({
    doctor_id: "",
    date: "",
    time: "",
    notes: ""
  });

  // 🔍 Search Patient
  const handleSearch = async () => {
    try {
      const res = await api.get(`/patients/search/${code}`);
      setPatient(res.data);

      const last = await api.get(`/appointments/last/${res.data.id}`);
      setLastData(last.data);


      // fetch history
      const hist = await api.get(`/diagnosis/patient/${res.data.id}`);
      setHistory(hist.data);

    } catch {
      alert("Patient not found ❌");
    }
  };

  // 🔁 Create Re-Appointment
  const handleReAppointment = async () => {
    try {
      await api.post("/appointments/", {
        patient_id: patient.id,
        doctor_id: appointment.doctor_id,
        date: appointment.date,
        time: appointment.time,
        notes: appointment.notes
      });

      alert("Re-Appointment Created ✅");

    } catch {
      alert("Error ❌");
    }
  };

  // return (
  //   <div>
  //     <h1 className="text-2xl font-bold text-blue-700 mb-6">
  //       Re-Appointment
  //     </h1>

  //     {/* Search */}
  //     <div className="flex gap-4 mb-6">
  //       <input
  //         placeholder="Enter Patient ID (PDMS00001)"
  //         className="input"
  //         value={code}
  //         onChange={(e) => setCode(e.target.value)}
  //       />
  //       <button onClick={handleSearch} className="bg-blue-600 text-white px-4 rounded">
  //         Search
  //       </button>
  //     </div>

  //     {/* Patient Info */}
  //     {patient && (
  //       <div className="bg-white p-4 rounded shadow mb-6">
  //         <h2 className="font-semibold">Patient Info</h2>
  //         <p>Name: {patient.name}</p>
  //         <p>Phone: {patient.phone}</p>
  //         <p>Blood Group: {patient.blood_group}</p>
  //       </div>
  //     )}
  //     {lastData && (
  //       <div className="bg-yellow-100 p-4 rounded shadow mb-6">
  //         <h2 className="font-semibold mb-2">Last Visit Info</h2>

  //         <p><b>DOB:</b> {lastData.dob}</p>
  //         <p><b>Address:</b> {lastData.address}</p>
  //         <p><b>Last Appointment:</b> {lastData.last_appointment_date}</p>
  //         <p><b>Status:</b> {lastData.last_status}</p>
  //       </div>
  //     )}


  //     {/* History */}
  //     {history.length > 0 && (
  //       <div className="bg-white p-4 rounded shadow mb-6">
  //         <h2 className="font-semibold mb-3">History</h2>

  //         {history.map((h, i) => (
  //           <div key={i} className="border-b py-2">
  //             <p><b>Diagnosis:</b> {h.diagnosis.diagnosis_text}</p>
  //             <p><b>Allergies:</b> {h.diagnosis.allergies}</p>

  //             {h.prescriptions.map((p, j) => (
  //               <p key={j}>
  //                 💊 {p.medicine_name} ({p.dosage})
  //               </p>
  //             ))}
  //           </div>
  //         ))}
  //       </div>
  //     )}

  //     {/* New Appointment */}
  //     {patient && (
  //       <div className="bg-white p-4 rounded shadow">
  //         <h2 className="font-semibold mb-3">New Appointment</h2>

  //         <div className="grid grid-cols-3 gap-4">
  //           <input placeholder="Doctor ID" className="input"
  //             onChange={(e) => setAppointment({...appointment, doctor_id: e.target.value})}
  //           />
  //           <input type="date" className="input"
  //             onChange={(e) => setAppointment({...appointment, date: e.target.value})}
  //           />
  //           <input type="time" className="input"
  //             onChange={(e) => setAppointment({...appointment, time: e.target.value})}
  //           />
  //         </div>

  //         <textarea placeholder="Notes" className="input mt-4"
  //           onChange={(e) => setAppointment({...appointment, notes: e.target.value})}
  //         />

  //         <button
  //           onClick={handleReAppointment}
  //           className="mt-4 bg-green-600 text-white px-6 py-2 rounded"
  //         >
  //           Schedule Appointment
  //         </button>
  //       </div>
  //     )}
  //   </div>
  // );
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-200 via-white to-green-200 p-6">

      {/* 🔷 TOP SEARCH BAR */}

      

      {/* <div className="bg-white/60 backdrop-blur-md rounded-xl shadow p-4 mb-6 flex justify-between items-center">
        
        <button
          onClick={() => navigate("/compounder")}
          className="mb-4 bg-white px-4 py-2 rounded-lg font-bold text-grey-800 shadow hover:bg-gray-100 "
        >
        Back
        </button>
        <input
          placeholder="Search Patient ID..."
          // className="input w-96 bg-white"
          className="input w-full max-w-xs bg-white"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Search
        </button>
      </div> */}
      <div className="bg-white/60 backdrop-blur-md rounded-xl shadow p-4 mb-6 flex items-center justify-between">

        {/* LEFT */}
        <button
          onClick={() => navigate("/compounder")}
          className="bg-white px-4 py-2 rounded-lg font-bold text-gray-800 shadow hover:bg-gray-100"
        >
        Back
        </button>

        {/* CENTER */}
        <div className="flex-1 flex justify-center">
          <input
            placeholder="Search Patient ID..."
            className="input w-full max-w-xs bg-white"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </div>

        {/* RIGHT */}
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700"
        >
          Search
        </button>

      </div>


      <h1 className="text-2xl font-semibold text-blue-900 mb-4">
        Re-Appointment Form
      </h1>

      {/* 🔷 MAIN GLASS CARD */}
      <div className="bg-white/60 backdrop-blur-xl border border-white/40 rounded-2xl shadow-xl p-6">

        {/* 🔷 PATIENT PROFILE */}
        {/* {patient && (
          <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl p-5 flex justify-between items-center mb-6 shadow-sm">

            
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-blue-300 flex items-center justify-center text-white text-xl shadow">
                👤
              </div>

              <div>
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  {patient.name}
                  <span className="text-xs bg-blue-200 px-2 py-1 rounded-full">
                    Patient ID: {patient.patient_code}
                  </span>
                </h2>

                <p className="text-sm text-gray-600">📞 {patient.phone}</p>
                <p className="text-sm text-gray-600">📍 {lastData?.address}</p>
              </div>
            </div>

            
            <div className="flex flex-col gap-2">
              <div className="bg-white px-4 py-2 rounded-lg shadow text-sm flex items-center gap-2">
                📅 <span>{lastData?.dob}</span>
              </div>

              <div className="bg-white px-4 py-2 rounded-lg shadow text-sm flex items-center gap-2">
                🩸 <span>{patient.blood_group}</span>
              </div>

              <div className="bg-white px-4 py-2 rounded-lg shadow text-sm flex items-center gap-2">
                🛡️ <span>{lastData?.last_appointment_date}</span>
              </div>
            </div>

          </div>
        )} */}
        {patient && (
          <div className="bg-gradient-to-r from-blue-100/80 via-blue-50/80 to-blue-100/60 backdrop-blur-md border border-blue-200 rounded-2xl p-6 flex justify-between items-center mb-6 shadow-md">

            {/* LEFT SIDE */}
            <div className="flex items-center gap-5">

              {/* AVATAR */}
              <div className="w-20 h-20 rounded-full bg-blue-200 flex items-center justify-center shadow-inner">
                <span className="text-3xl text-blue-700">👤</span>
              </div>

              {/* DETAILS */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 flex items-center gap-3">
                  {patient.name}

                  {/* BADGE */}
                  <span className="text-xs bg-blue-200 text-blue-800 px-3 py-1 rounded-full font-medium">
                    Patient ID: {patient.patient_code}
                  </span>
                </h2>

                <div className="mt-2 space-y-1 text-sm text-gray-600">
                  <p>📞 {patient.phone}</p>
                  <p>📧 {patient.email || "—"}</p>
                  <p>📍 {lastData?.address}</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE INFO TILES */}
            {/* <div className="flex flex-col gap-3">

              <div className="bg-white px-4 py-3 rounded-xl shadow-sm flex items-center gap-3 min-w-[220px]">
                <span className="text-blue-600 text-lg">📅</span>
                <div className="text-sm">
                  <p className="text-gray-500 text-xs">Date of Birth</p>
                  <p className="font-medium">{lastData?.dob}</p>
                </div>
              </div>

              <div className="bg-white px-4 py-3 rounded-xl shadow-sm flex items-center gap-3">
                <span className="text-red-500 text-lg">🩸</span>
                <div className="text-sm">
                  <p className="text-gray-500 text-xs">Blood Group</p>
                  <p className="font-medium">{patient.blood_group}</p>
                </div>
              </div>

              <div className="bg-white px-4 py-3 rounded-xl shadow-sm flex items-center gap-3">
                <span className="text-blue-500 text-lg">🛡️</span>
                <div className="text-sm">
                  <p className="text-gray-500 text-xs">Last Visit</p>
                  <p className="font-medium">{lastData?.last_appointment_date}</p>
                </div>
              </div>

            </div> */}

            {/* RIGHT SIDE INFO TILES */}
            <div className="grid grid-cols-2 gap-3">

              {/* DATE OF BIRTH */}
              <div className="bg-white px-4 py-3 rounded-xl shadow-sm flex items-center gap-3">
                <span className="text-blue-600 text-lg">📅</span>
                <div className="text-sm">
                  <p className="text-gray-500 text-xs">Date of Birth</p>
                  <p className="font-medium">{lastData?.dob}</p>
                </div>
              </div>

              {/* LAST APPOINTMENT */}
              <div className="bg-white px-4 py-3 rounded-xl shadow-sm flex items-center gap-3">
                <span className="text-purple-600 text-lg">📍</span>
                <div className="text-sm">
                  <p className="text-gray-500 text-xs">Last Appointment</p>
                  <p className="font-medium">{lastData?.last_appointment_date}</p>
                </div>
              </div>

              {/* BLOOD GROUP */}
              <div className="bg-white px-4 py-3 rounded-xl shadow-sm flex items-center gap-3">
                <span className="text-red-500 text-lg">🩸</span>
                <div className="text-sm">
                  <p className="text-gray-500 text-xs">Blood Group</p>
                  <p className="font-medium">{patient.blood_group}</p>
                </div>
              </div>

              {/* STATUS */}
              <div className="bg-white px-4 py-3 rounded-xl shadow-sm flex items-center gap-3">
                <span className="text-green-600 text-lg">🛡️</span>
                <div className="text-sm">
                  <p className="text-gray-500 text-xs">Status</p>
                  <p className="font-medium capitalize">{lastData?.last_status}</p>
                </div>
              </div>

            </div>


          </div>
        )}
        {/* 🔷 SCHEDULE SECTION */}
        {patient && (
          <div className="rounded-xl overflow-hidden border shadow-sm">

            {/* HEADER STRIP */}
            <div className="bg-gradient-to-r from-green-100 to-blue-100 px-4 py-2 font-medium text-blue-800">
              Schedule Re-Appointment
            </div>

            {/* FORM */}
            <div className="p-4 grid grid-cols-3 gap-4">

              <input
                placeholder="Doctor"
                className="input bg-white"
                onChange={(e) =>
                  setAppointment({ ...appointment, doctor_id: e.target.value })
                }
              />

              <input
                type="date"
                className="input bg-white"
                onChange={(e) =>
                  setAppointment({ ...appointment, date: e.target.value })
                }
              />

              <input
                type="time"
                className="input bg-white"
                onChange={(e) =>
                  setAppointment({ ...appointment, time: e.target.value })
                }
              />

            </div>

            <div className="p-4">
              <textarea
                placeholder="Notes"
                className="input w-full bg-white"
                onChange={(e) =>
                  setAppointment({ ...appointment, notes: e.target.value })
                }
              />
            </div>

            {/* 🔥 FOOTER BAR */}
            <div className="bg-gradient-to-r from-blue-200 to-blue-400 p-4 flex justify-end">
              <button
                onClick={handleReAppointment}
                className="bg-blue-700 text-white px-8 py-2 rounded-lg shadow hover:bg-blue-800"
              >
                Schedule Appointment
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );


}

export default ReAppointment;