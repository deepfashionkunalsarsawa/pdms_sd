// import { useState } from "react";
// import api from "../../services/api";
// import { useNavigate } from "react-router-dom";

// function Login() {
//   const [form, setForm] = useState({
//     email: "",
//     password: "",
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleLogin = async () => {
//     try {
//       const res = await api.post("/auth/login", form);

//       // Save token
//       localStorage.setItem("token", res.data.access_token);
//       localStorage.setItem("role", res.data.role);

//       // Redirect based on role
//       if (res.data.role === "admin") navigate("/admin");
//       else if (res.data.role === "doctor") navigate("/doctor");
//       else navigate("/compounder");

//     } catch (err) {
//       alert("Login failed");
//     }
//   };

//   return (
//     <div className="h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-green-100">
//       <div className="bg-white p-8 rounded-xl shadow w-96">
//         <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
//           PDMS Login
//         </h2>

//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           className="w-full mb-3 p-2 border rounded"
//           onChange={handleChange}
//         />

//         <input
//           type="password"
//           name="password"
//           placeholder="Password"
//           className="w-full mb-4 p-2 border rounded"
//           onChange={handleChange}
//         />

//         <button
//           onClick={handleLogin}
//           className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//         >
//           Login
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Login;
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../../services/api";

export default function Login() {
  const { role } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        ...form,
        role
      });

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("role", res.data.role);

      navigate(`/${res.data.role}`);
    } catch {
      alert("Login failed");
    }
  };

  // return (
  //   <div className="h-screen flex items-center justify-center">
  //     <div className="bg-white p-6 rounded shadow w-80">
  //       <h2 className="text-xl font-bold mb-4 capitalize">{role} Login</h2>

  //       <input
  //         placeholder="Email"
  //         className="input mb-2"
  //         onChange={(e) => setForm({...form, email: e.target.value})}
  //       />

  //       <input
  //         placeholder="Password"
  //         type="password"
  //         className="input mb-4"
  //         onChange={(e) => setForm({...form, password: e.target.value})}
  //       />

  //       <button
  //         onClick={handleLogin}
  //         className="bg-blue-600 text-white w-full py-2 rounded"
  //       >
  //         Login
  //       </button>
  //     </div>
  //   </div>
  // );


  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-white to-green-100 flex items-center justify-center relative px-4">

      {/* 🔙 BACK BUTTON */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 bg-white px-8 py-3 rounded-lg text-l shadow font-bold text-grey-800 hover:bg-gray-100"
      >
        Back
      </button>

      {/* 🔷 LOGIN CARD */}
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md md:max-w-lg p-10">

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8 capitalize">
          {role} Login
        </h2>

        {/* EMAIL */}
        <div className="mb-5">
          <label className="block text-sm font-bold text-gray-800 mb-1 capitalize">
            {role} Email
          </label>

          <div className="flex items-center border rounded-lg px-3 py-2">
            <span className="mr-2 text-gray-400">👤</span>
            <input
              type="text"
              placeholder={`Enter ${role} Email`}
              className="w-full outline-none"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div className="mb-6">
          <label className="block text-sm font-bold text-gray-800 mb-1 capitalize">
            Password
          </label>

          <div className="flex items-center border rounded-lg px-3 py-2">
            <span className="mr-2 text-gray-400">🔒</span>
            <input
              type="password"
              placeholder="Enter Password"
              className="w-full outline-none"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            {/* <span className="text-gray-400 cursor-pointer">👁️</span> */}
          </div>
        </div>

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
        >
          Login
        </button>

        {/* FORGOT PASSWORD */}
        <p className="text-center text-sm text-blue-600 mt-4 cursor-pointer hover:underline">
          Forgot your password?
        </p>

      </div>
    </div>
  );

}
