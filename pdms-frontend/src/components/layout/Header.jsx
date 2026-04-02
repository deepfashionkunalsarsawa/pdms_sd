// import { useNavigate } from "react-router-dom";

// function Header() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     // 🔥 clear auth data
//     localStorage.removeItem("token");
//     localStorage.removeItem("role");

//     // 🔥 redirect to home
//     navigate("/");

//     // 🔥 optional: force reload (extra safety)
//     window.location.reload();
//   };

//   return (
//     <div className="flex justify-between items-center p-4 bg-white shadow">
//       <h1 className="text-xl font-bold text-blue-600">
//         S&O Eyecare PDMS
//       </h1>

//       <button
//         onClick={handleLogout}
//         className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
//       >
//         Logout
//       </button>
//     </div>
//   );
// }

// export default Header;






import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";

import logo2 from "../../assets/logo2.png";

function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="flex justify-between items-center px-6 py-1 bg-white shadow-sm border-b">
      
      {/* LEFT - Logo + Text */}
      <div className="flex items-center gap-3">
        <img
          src={logo}
          alt="logo"
          className="h-24 w-auto object-contain"
        />

        <img
          src={logo2}
          alt="logo2"
          className="h-20 w-auto object-contain"
        />
      </div>
      {/* <img
        src={logo}
        alt="S&O Eyecare"
        className="h-14 object-contain"
      /> */}
      {/* RIGHT - Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 bg-blue-900 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
      >
        🔓 Logout
      </button>
    </div>
  );
}

export default Header;