import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaUser, FaUserShield, FaUserTie, FaExclamationTriangle, FaTrash } from "react-icons/fa";

const Manageuser = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/users").then((res) => {
      setUsers(res.data);
    });
  }, []);

  const updateRole = (id, role) => {
    axios.patch(`http://localhost:3000/users/role/${id}`, { role }).then(() => {
      setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, role } : u)));
      Swal.fire("Updated!", `User role changed to ${role}`, "success");
    });
  };

  const markFraud = (id) => {
    axios.patch(`http://localhost:3000/users/fraud/${id}`).then(() => {
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, isFraud: true } : u))
      );
      Swal.fire("Marked!", "User marked as fraud.", "warning");
    });
  };

  const deleteUser = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This user will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`http://localhost:3000/users/${id}`)
          .then(() => {
            setUsers((prev) => prev.filter((u) => u._id !== id));
            Swal.fire("Deleted!", "The user has been removed.", "success");
          })
          .catch(() => Swal.fire("Error!", "Failed to delete user.", "error"));
      }
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center mb-6 text-[#00B3F3]">
        <FaUser className="inline mr-2 text-[#00B3F3]" />
        Manage Users
      </h2>

      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="table w-full">
          <thead className="bg-[#00B3F3] text-white">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role / Status</th>
              <th className="pl-22">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-gray-50">
            {users.map((u, index) => (
              <tr
                key={u._id}
                className={index % 2 === 0 ? "bg-gray-100" : "bg-white"}
              >
                <td className="font-medium">{u.name}</td>
                <td>{u.email}</td>
                <td>
                  {u.isFraud ? (
                    <span className="text-red-500 font-bold flex items-center">
                      <FaExclamationTriangle className="mr-1" /> Fraud
                    </span>
                  ) : u.role === "admin" ? (
                    <span className="text-green-600 font-semibold flex items-center">
                      <FaUserShield className="mr-1" /> Admin
                    </span>
                  ) : u.role === "agent" ? (
                    <span className="text-blue-500 font-semibold flex items-center">
                      <FaUserTie className="mr-1" /> Agent
                    </span>
                  ) : (
                    <span className="text-gray-600 flex items-center">
                      <FaUser className="mr-1" /> User
                    </span>
                  )}
                </td>
                <td className="space-x-2">
                  {!u.isFraud && (
                    <>
                      <button
                        onClick={() => updateRole(u._id, "admin")}
                        className="btn btn-sm bg-green-500 hover:bg-green-600 text-white"
                      >
                        Make Admin
                      </button>
                      <button
                        onClick={() => updateRole(u._id, "agent")}
                        className="btn btn-sm bg-blue-500 hover:bg-blue-600 text-white"
                      >
                        Make Agent
                      </button>
                    </>
                  )}
                  {u.role === "agent" && !u.isFraud && (
                    <button
                      onClick={() => markFraud(u._id)}
                      className="btn btn-sm bg-yellow-500 hover:bg-yellow-600 text-white"
                    >
                      Mark Fraud
                    </button>
                  )}
                  <button
                    onClick={() => deleteUser(u._id)}
                    className="btn btn-sm bg-red-500 hover:bg-red-600 text-white"
                  >
                    <FaTrash className="inline mr-1" /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Manageuser;
