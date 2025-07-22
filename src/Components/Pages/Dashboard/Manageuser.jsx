import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const Manageuser = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("https://dream-home-server-eight.vercel.app/users").then((res) => {
      setUsers(res.data);
    });
  }, []);

  const updateRole = (id, role) => {
    axios.patch(`https://dream-home-server-eight.vercel.app/users/role/${id}`, { role }).then(() => {
      setUsers((prev) => prev.map((u) => (u._id === id ? { ...u, role } : u)));
    });
  };

  const markFraud = (id) => {
    axios.patch(`https://dream-home-server-eight.vercel.app/users/fraud/${id}`).then(() => {
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, isFraud: true } : u))
      );
    });
  };

  const deleteUser = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`https://dream-home-server-eight.vercel.app/users/${id}`)
          .then(() => {
            setUsers((prev) => prev.filter((u) => u._id !== id));

            Swal.fire("Deleted!", "The user has been deleted.", "success");
          })
          .catch(() => {
            Swal.fire("Error!", "Failed to delete the user.", "error");
          });
      }
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl mb-4 text-center">Manage Users</h2>
      <table className="table w-full">
        <thead className="bg-gray-200">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody className="bg-green-200">
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.isFraud ? "Fraud" : u.role}</td>
              <td className="space-x-2">
                {!u.isFraud && (
                  <>
                    <button
                      onClick={() => updateRole(u._id, "admin")}
                      className="btn btn-sm btn-primary"
                    >
                      Make Admin
                    </button>
                    <button
                      onClick={() => updateRole(u._id, "agent")}
                      className="btn btn-sm btn-secondary"
                    >
                      Make Agent
                    </button>
                  </>
                )}
                {u.role === "agent" && !u.isFraud && (
                  <button
                    onClick={() => markFraud(u._id)}
                    className="btn btn-sm btn-warning"
                  >
                    Mark as Fraud
                  </button>
                )}
                <button
                  onClick={() => deleteUser(u._id)}
                  className="btn btn-sm btn-error"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Manageuser;
