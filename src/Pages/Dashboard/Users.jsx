import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

const Users = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");         // search input state
  const [selectedUser, setSelectedUser] = useState(null); // selected user for modal

  // Fetch users with optional search
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users", search], // include search in queryKey
    queryFn: async () => {
      const res = await axiosSecure.get(`/users?search=${search}`);
      return res.data;
    },
  });

  // Mutation to update user role
  const updateRoleMutation = useMutation({
    mutationFn: async ({ id, newRole }) => {
      const res = await axiosSecure.patch(`/users/${id}`, { role: newRole });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
      Swal.fire("Success", "User role updated", "success");
    },
    onError: () => {
      Swal.fire("Error", "Could not update role", "error");
    },
  });

  const handleUpdateRole = (id) => {
    Swal.fire({
      title: "Update Role",
      input: "select",
      inputOptions: {
        student: "student",
        tutor: "tutor",
        admin: "admin",
      },
      inputPlaceholder: "Select new role",
      showCancelButton: true,
    }).then((result) => {
      if (result.isConfirmed && result.value) {
        updateRoleMutation.mutate({ id, newRole: result.value });
      }
    });
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">All Users</h2>
      
      {/* Search bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by name or email..."
          className="input input-bordered w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan="5" className="text-center">No users found</td></tr>
              ) : users.map((user, index) => (
                <tr key={user._id}>
                  <td>{index + 1}</td>
                  <td>{user.name || "N/A"}</td>
                  <td>{user.email}</td>
                  <td><span className="badge badge-outline">{user.role}</span></td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-xs btn-info"
                      onClick={() => setSelectedUser(user)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-xs btn-success"
                      onClick={() => handleUpdateRole(user._id)}
                    >
                      Update Role
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {selectedUser && (
        <dialog id="view_modal" className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">User Details</h3>
            <p><strong>Name:</strong> {selectedUser.name || "N/A"}</p>
            <p><strong>Email:</strong> {selectedUser.email}</p>
            <p><strong>Role:</strong> {selectedUser.role}</p>
            <div className="modal-action">
              <button className="btn btn-sm" onClick={() => setSelectedUser(null)}>Close</button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default Users;
