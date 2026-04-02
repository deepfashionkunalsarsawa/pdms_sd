import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";


function Dashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchTomorrow();
  }, []);

  const fetchTomorrow = async () => {
    try {
      const res = await api.get("/appointments/tomorrow");
      setAppointments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // return (
  //   <div>
  //     {/* Title */}
  //     <h1 className="text-2xl font-bold text-blue-700 mb-6">
  //       Compounder Dashboard
  //     </h1>

  //     {/* Cards */}
  //     <div className="grid grid-cols-3 gap-6 mb-8">

  //       {/* Register */}
  //       <div className="bg-gradient-to-r from-blue-400 to-blue-600 text-white p-6 rounded-xl shadow">
  //         <h2 className="text-lg font-semibold">Register Patient</h2>
  //         <p className="text-sm mt-2">Add new patient & appointment</p>
  //         <button onClick={() => navigate("/compounder/register")} className="mt-4 bg-white text-blue-600 px-3 py-1 rounded">
  //           Open
  //         </button>
  //       </div>

  //       {/* View Patients */}
  //       <div className="bg-gradient-to-r from-green-400 to-green-600 text-white p-6 rounded-xl shadow">
  //         <h2 className="text-lg font-semibold">View Patients</h2>
  //         <p className="text-sm mt-2">See all registered patients</p>
  //         <button onClick={() => navigate("/compounder/reappointment")} className="mt-4 bg-white text-green-600 px-3 py-1 rounded">
  //           Open
  //         </button>
  //       </div>

  //       {/* Tomorrow */}
  //       <div className="bg-gradient-to-r from-purple-400 to-purple-600 text-white p-6 rounded-xl shadow">
  //         <h2 className="text-lg font-semibold">Tomorrow Appointments</h2>
  //         <p className="text-sm mt-2">Check upcoming schedule</p>
  //         <button onClick={() => navigate("/compounder/tomorrow")} className="mt-4 bg-white text-purple-600 px-3 py-1 rounded">
  //           View All
  //         </button>
  //       </div>
  //     </div>

  //     {/* Tomorrow Table */}
  //     <div className="bg-white p-6 rounded-xl shadow">
  //       <h2 className="text-lg font-semibold mb-4">
  //         Tomorrow Appointments
  //       </h2>

  //       <table className="w-full text-left">
  //         <thead>
  //           <tr className="border-b">
  //             {/* <th className="p-2">Patient ID</th>
  //             <th className="p-2">Doctor</th>
  //             <th className="p-2">Time</th> */}

  //             <th className="p-2">Patient ID</th>
  //             <th className="p-2">Name</th>
  //             <th className="p-2">Phone</th>
  //             <th className="p-2">Doctor</th>
  //             <th className="p-2">Time</th>

  //           </tr>
  //         </thead>

  //         <tbody>
  //           {appointments.map((a) => (
  //             <tr key={a.id} className="border-b">
  //               {/* <td className="p-2">{a.patient_id}</td>
  //               <td className="p-2">{a.doctor_id}</td>
  //               <td className="p-2">{a.time}</td> */}

  //               <td className="p-2">{a.patient_code}</td>
  //               <td className="p-2">{a.patient_name}</td>
  //               <td className="p-2">{a.patient_phone}</td>
  //               <td className="p-2">{a.doctor_id}</td>
  //               <td className="p-2">{a.time}</td>

  //             </tr>
  //           ))}
  //         </tbody>
  //       </table>
  //     </div>
  //   </div>
  // );
  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      {/* TITLE */}
      {/* <h1 className="text-2xl font-semibold text-blue-700 mb-6">
        Compounder Dashboard
      </h1> */}

      {/* 🔷 TOP CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

        {/* REGISTER CARD */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="bg-blue-50 rounded-xl p-6 flex flex-col items-center">
            
            {/* ICON */}
            <div className="bg-blue-200 p-3 rounded-full mb-4 text-xl">
              👤
            </div>

            {/* BUTTON */}
            <button
              onClick={() => navigate("/compounder/register")}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-medium"
            >
              Register New Patient
            </button>
          </div>
        </div>

        {/* VIEW PATIENT CARD */}
        <div className="bg-white rounded-2xl shadow-md p-8">
          <div className="bg-green-50 rounded-xl p-6 flex flex-col items-center">
            
            <div className="bg-green-200 p-3 rounded-full mb-4 text-xl">
              👥
            </div>

            <button
              onClick={() => navigate("/compounder/reappointment")}
              className="w-full bg-green-600 text-white py-4 rounded-lg font-medium"
            >
              View Existing Patients
            </button>
          </div>
        </div>

      </div>

      {/* 🔷 TABLE SECTION */}
      <div className="bg-white rounded-2xl shadow-md p-6">

        <h2 className="text-lg font-semibold mb-4">
          Tomorrow's Appointments
        </h2>

        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100 text-gray-600 text-sm">
              {/* <th className="p-3">Patient</th>
              <th className="p-3">Patient ID</th>
              <th className="p-3">Appointments</th>
              <th className="p-3">Doctor Phone</th> */}
              <th className="p-2">Patient ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Doctor</th>
              <th className="p-2">Time</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a) => (
              <tr key={a.id} className="border-b hover:bg-gray-50">
                {/* <td className="p-3">{a.patient_name}</td>
                <td className="p-3">{a.patient_code}</td>
                <td className="p-3">{a.date || "—"}</td>
                <td className="p-3">{a.patient_phone}</td> */}
                <td className="p-2">{a.patient_code}</td>
                <td className="p-2">{a.patient_name}</td>
                <td className="p-2">{a.patient_phone}</td>
                <td className="p-2">{a.doctor_id}</td>
                <td className="p-2">{a.time}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* VIEW ALL BUTTON */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => navigate("/compounder/tomorrow")}
            className="flex items-center gap-2 border font-bold border-blue-500 text-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50"
          >
             View All Appointments
          </button>
        </div>

      </div>

    </div>
  );

}

export default Dashboard;