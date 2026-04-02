import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

function RegisterPatient() {
  const navigate = useNavigate(); 
  const [form, setForm] = useState({
    name: "",
    dob: "",
    gender: "",
    blood_group: "",
    marital_status: "",
    phone: "",
    email: "",
    address: "",
    emergency_contact: "",
    emergency_person: "",
    doctor_id: "",
    date: "",
    time: "",
    notes: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      // 1️⃣ Create patient
      const patientRes = await api.post("/patients/", form);

      const patientId = patientRes.data.id;

      // 2️⃣ Create appointment
      await api.post("/appointments/", {
        patient_id: patientId,
        doctor_id: form.doctor_id,
        date: form.date,
        time: form.time,
        notes: form.notes
      });

      alert("Patient Registered Successfully ✅");

    } catch (err) {
      alert("Error occurred ❌");
    }
  };

  // return (
  //   <div>
  //     <h1 className="text-2xl font-bold text-blue-700 mb-6">
  //       Register Patient
  //     </h1>

  //     <div className="bg-white p-6 rounded-xl shadow space-y-6">

  //       {/* Personal Info */}
  //       <div>
  //         <h2 className="font-semibold mb-3">Personal Information</h2>

  //         <div className="grid grid-cols-3 gap-4">
  //           <input name="name" placeholder="Full Name" className="input" onChange={handleChange} />
  //           <input type="date" name="dob" className="input" onChange={handleChange} />
            
  //           <select name="gender" className="input" onChange={handleChange}>
  //             <option>Gender</option>
  //             <option>Male</option>
  //             <option>Female</option>
  //           </select>

  //           <input name="blood_group" placeholder="Blood Group" className="input" onChange={handleChange} />
  //           <input name="marital_status" placeholder="Marital Status" className="input" onChange={handleChange} />
  //         </div>
  //       </div>

  //       {/* Contact */}
  //       <div>
  //         <h2 className="font-semibold mb-3">Contact Info</h2>

  //         <div className="grid grid-cols-3 gap-4">
  //           <input name="phone" placeholder="Phone" className="input" onChange={handleChange} />
  //           <input name="email" placeholder="Email" className="input" onChange={handleChange} />
  //           <input name="address" placeholder="Address" className="input" onChange={handleChange} />
  //         </div>
  //       </div>

  //       {/* Emergency */}
  //       <div>
  //         <h2 className="font-semibold mb-3">Emergency</h2>

  //         <div className="grid grid-cols-2 gap-4">
  //           <input name="emergency_contact" placeholder="Contact" className="input" onChange={handleChange} />
  //           <input name="emergency_person" placeholder="Person" className="input" onChange={handleChange} />
  //         </div>
  //       </div>

  //       {/* Appointment */}
  //       <div>
  //         <h2 className="font-semibold mb-3">Appointment</h2>

  //         <div className="grid grid-cols-3 gap-4">
  //           <input name="doctor_id" placeholder="Doctor ID" className="input" onChange={handleChange} />
  //           <input type="date" name="date" className="input" onChange={handleChange} />
  //           <input type="time" name="time" className="input" onChange={handleChange} />
  //         </div>

  //         <textarea name="notes" placeholder="Notes" className="input mt-4" onChange={handleChange} />
  //       </div>

  //       {/* Submit */}
  //       <button
  //         onClick={handleSubmit}
  //         className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
  //       >
  //         Register Patient
  //       </button>
  //     </div>
  //   </div>
  // );
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-white to-green-100 p-6">

      {/* 🔙 BACK */}
      <button
        onClick={() => navigate("/compounder")}
        className="mb-4 bg-white px-4 py-2 rounded-lg font-bold text-grey-800 shadow hover:bg-gray-100 "
      >
       Back
      </button>

      <h1 className="text-2xl font-semibold text-blue-800 mb-6">
        New Patient Registration
      </h1>

      <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6">

        {/* 🔷 PERSONAL INFO */}
        <div className="border rounded-xl overflow-hidden">
          <div className="bg-blue-100 px-4 py-2 font-medium text-blue-800">
            Personal Information
          </div>

          <div className="p-4 grid grid-cols-2 md:grid-cols-3 gap-4">
            <input name="name" placeholder="Full Name" className="input" onChange={handleChange} />
            <input type="date" name="dob" className="input" onChange={handleChange} />

            <select name="gender" className="input" onChange={handleChange}>
              <option>Select Gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>

            <select name="blood_group" className="input" onChange={handleChange}>
              <option>Select Blood Group</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>O+</option>
              <option>O-</option>
              <option>AB+</option>
              <option>AB-</option>
            </select>

            <select name="marital_status" className="input" onChange={handleChange}>
              <option>Select Marital Status</option>
              <option>Married</option>
              <option>Unmarried</option>


            </select>
          </div>
        </div>

        {/* 🔷 CONTACT */}
        <div className="border rounded-xl overflow-hidden">
          <div className="bg-blue-100 px-4 py-2 font-medium text-blue-800">
            Contact Information
          </div>

          <div className="p-4 grid grid-cols-2 md:grid-cols-3 gap-4">
            <input name="phone" placeholder="Contact Number" className="input" onChange={handleChange} />
            <input name="email" placeholder="Email Address" className="input" onChange={handleChange} />
            <input name="address" placeholder="Address" className="input col-span-2 md:col-span-3" onChange={handleChange} />
          </div>

          <div className="p-4 grid grid-cols-2 gap-4">
            <input name="emergency_contact" placeholder="Emergency Number" className="input" onChange={handleChange} />
            <input name="emergency_person" placeholder="Emergency Contact Person" className="input" onChange={handleChange} />
          </div>
        </div>

        {/* 🔷 APPOINTMENT */}
        <div className="border rounded-xl overflow-hidden">
          <div className="bg-blue-100 px-4 py-2 font-medium text-blue-800">
            Schedule Appointment
          </div>

          <div className="p-4 grid grid-cols-2 md:grid-cols-3 gap-4">
            <input name="doctor_id" placeholder="Doctor" className="input" onChange={handleChange} />
            <input type="date" name="date" className="input" onChange={handleChange} />
            <input type="time" name="time" className="input" onChange={handleChange} />
          </div>

          <div className="p-4">
            <textarea name="notes" placeholder="Notes" className="input w-full" onChange={handleChange} />
          </div>
        </div>

        {/* 🔥 BUTTON RIGHT SIDE */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-8 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Register Patient
          </button>
        </div>

      </div>
    </div>
  );

}

export default RegisterPatient;