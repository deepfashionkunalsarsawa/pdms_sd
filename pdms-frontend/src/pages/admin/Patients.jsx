import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

function Patients() {
  const [currentPage, setCurrentPage] = useState(1);
  const patientsPerPage = 20;
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    const res = await api.get("/admin/patients");
    setPatients(res.data);
  };

  // 🔍 Search
  const handleSearch = async () => {
    try {
      const res = await api.get(`/admin/patients/search/${search}`);
      setPatients(res.data);
    } catch {
      alert("Patient not found ❌");
    }
  };
  const indexOfLast = currentPage * patientsPerPage;
  const indexOfFirst = indexOfLast - patientsPerPage;

  const currentPatients = patients.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(patients.length / patientsPerPage);


  return (
    <div>

      <h1 className="text-2xl font-bold text-blue-700 mb-6">
        All Patients
      </h1>

      {/* Search */}
      <div className="flex gap-4 mb-6">
        <input
          placeholder="Search by Patient ID"
          className="input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Search
        </button>

        <button
          onClick={fetchPatients}
          className="bg-gray-500 text-white px-4 rounded"
        >
          Reset
        </button>
      </div>

      {/* Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full text-left">

          <thead>
            <tr className="border-b">
              <th className="p-2">Patient ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Address</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {/* {patients.map((p) => ( */}
            {currentPatients.map((p) => (
              <tr key={p.id} className="border-b">
                <td className="p-2">{p.patient_code}</td>
                <td className="p-2">{p.name}</td>
                <td className="p-2">{p.phone}</td>
                <td className="p-2">{p.address}</td>

                <td className="p-2">
                  <button
                    onClick={() => navigate(`/admin/patient/${p.id}`)}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>


        </table>
        <div className="flex justify-between items-center mt-4">

          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="bg-gray-300 px-4 py-2 rounded disabled:opacity-50"
          >
            Previous
          </button>

          <span className="text-sm">
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>
    </div>
  );
}

export default Patients;