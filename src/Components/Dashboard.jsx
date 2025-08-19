import { useState } from "react";

const Dashboard = () => {
  const [student, setStudent] = useState({ name: "", email: "", cnic: "" });
  const [studentsList, setStudentsList] = useState([]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (student.name && student.email && student.cnic) {
      setStudentsList([...studentsList, student]);
      setStudent({ name: "", email: "", cnic: "" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 flex flex-col items-center py-10 px-5">
      <h2 className="text-3xl font-bold text-white mb-6">
        Dashboard - Student Form
      </h2>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg space-y-5"
      >
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
        />

        <input
          type="email"
          name="email"
          placeholder="Student Email"
          value={student.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
        />

        <input
          type="text"
          name="cnic"
          placeholder="Student CNIC"
          value={student.cnic}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition duration-300"
        >
          Add Student
        </button>
      </form>

      {/* Students List */}
      <div className="mt-10 w-full max-w-3xl">
        <h3 className="text-2xl font-semibold text-white mb-4">Students List</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-lg shadow-lg overflow-hidden">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">CNIC</th>
              </tr>
            </thead>
            <tbody>
              {studentsList.map((s, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-100 transition"
                >
                  <td className="px-6 py-3">{s.name}</td>
                  <td className="px-6 py-3">{s.email}</td>
                  <td className="px-6 py-3">{s.cnic}</td>
                </tr>
              ))}
              {studentsList.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="px-6 py-4 text-center text-gray-500"
                  >
                    No students added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
