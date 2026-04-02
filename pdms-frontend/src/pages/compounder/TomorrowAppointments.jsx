import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";


function TomorrowAppointments() {
  const navigate = useNavigate(); 
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await api.get("/appointments/tomorrow");
      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // 📲 WhatsApp Reminder
  const handleReminder = (phone, name, time) => {
    const msg = `Hello ${name}, reminder for your appointment tomorrow at ${time}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  // 🔁 Reschedule
  const handleReschedule = async (id) => {
    const newDate = prompt("Enter new date (YYYY-MM-DD)");
    const newTime = prompt("Enter new time (HH:MM:SS)");

    if (!newDate || !newTime) return;

    try {
      await api.put(`/appointments/${id}`, {
        date: newDate,
        time: newTime
      });

      alert("Rescheduled ✅");
      fetchData();

    } catch {
      alert("Error ❌");
    }
  };

  return (
    <div>
      <button
        onClick={() => navigate("/compounder")}
        className="mb-4 bg-white px-4 py-2 rounded-lg font-bold text-grey-800 shadow hover:bg-gray-100 "
      >
       Back
      </button>
      <h1 className="text-2xl font-bold text-blue-800 mb-6">
        Tomorrow Appointments
      </h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full text-left">

          <thead>
            <tr className="border-b">
              {/* <th className="p-2">Patient ID</th>
              <th className="p-2">Doctor</th>
              <th className="p-2">Time</th> */}
              <th className="p-2">Patient ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Doctor</th>
              <th className="p-2">Time</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((a) => (
              <tr key={a.id} className="border-b">
                {/* <td className="p-2">{a.patient_id}</td>
                <td className="p-2">{a.doctor_id}</td>
                <td className="p-2">{a.time}</td> */}
                <td className="p-2">{a.patient_code}</td>
                <td className="p-2">{a.patient_name}</td>
                <td className="p-2">{a.patient_phone}</td>
                <td className="p-2">{a.doctor_id}</td>
                <td className="p-2">{a.time}</td>


                <td className="p-2 flex gap-2">
                  <button
                    // onClick={() => handleReminder("91XXXXXXXXXX", "Patient", a.time)}
                    onClick={() => handleReminder(a.patient_phone, a.patient_name, a.time)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Remind
                  </button>

                  <button
                    onClick={() => handleReschedule(a.id)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Reschedule
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}

export default TomorrowAppointments;