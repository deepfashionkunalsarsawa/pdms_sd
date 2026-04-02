import { useEffect, useState } from "react";
import api from "../../services/api";
import { useParams, useNavigate } from "react-router-dom";

function AdminPanel() {
  const navigate = useNavigate(); 
  const [medicines, setMedicines] = useState([]);
  const [form, setForm] = useState({ name: "", type: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchMedicines();
  }, []);

  const fetchMedicines = async () => {
    const res = await api.get("/medicines/");
    setMedicines(res.data);
  };

  // ➕ Add / Update
  const handleSubmit = async () => {
    try {
      if (editId) {
        await api.put(`/medicines/${editId}`, form);
        setEditId(null);
      } else {
        await api.post("/medicines/", form);
      }

      setForm({ name: "", type: "" });
      fetchMedicines();

    } catch {
      alert("Error ❌");
    }
  };

  // ✏️ Edit
  const handleEdit = (med) => {
    setForm({ name: med.name, type: med.type });
    setEditId(med.id);
  };

  // ❌ Delete
  const handleDelete = async (id) => {
    if (!confirm("Delete this medicine?")) return;

    await api.delete(`/medicines/${id}`);
    fetchMedicines();
  };

  return (
    <div>
      <div>
        <button
          onClick={() => navigate("/doctor")}
          className="bg-white px-4 py-2 rounded-lg font-bold text-grey-800 shadow hover:bg-gray-100 "
        >
        Back
        </button>
        <h1 className="text-2xl font-bold text-blue-700 mb-6">
          Doctor Admin Panel
        </h1>
        
      </div>
      {/* Add Form */}
      <div className="bg-white p-6 rounded-xl shadow mb-6 flex gap-4">
        <input
          placeholder="Medicine Name"
          className="input"
          value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value})}
        />

        <select
          className="input"
          value={form.type}
          onChange={(e) => setForm({...form, type: e.target.value})}
        >
          <option value="">Select Type</option>
          <option value="tablet">Tablet</option>
          <option value="syrup">Syrup</option>
          <option value="eye_drop">Eye Drop</option>
        </select>

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white px-4 rounded"
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* Table */}
      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full text-left">

          <thead>
            <tr className="border-b">
              <th className="p-2">Name</th>
              <th className="p-2">Type</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {medicines.map((m) => (
              <tr key={m.id} className="border-b">
                <td className="p-2">{m.name}</td>
                <td className="p-2">{m.type}</td>

                <td className="p-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(m)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(m.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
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

export default AdminPanel;