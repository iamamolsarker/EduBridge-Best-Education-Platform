import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import Loading from "../../Component/Loading/Loading";

const PendingTutors = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [selectedTutor, setSelectedTutor] = useState(null);

  // Fetch pending applications
  const { data: applications = [], isLoading } = useQuery({
    queryKey: ["pendingTutors"],
    queryFn: async () => {
      const res = await axiosSecure.get("/tutor-applications?status=pending");
      return res.data;
    },
  });

  // Approve mutation
  const approveMutation = useMutation({
    mutationFn: async ({ id, email }) => {
      return await axiosSecure.patch(`/tutor-applications/approve/${id}`, {
        email,
      });
    },
    onSuccess: () => {
      Swal.fire("Approved!", "Tutor approved successfully", "success");
      queryClient.invalidateQueries(["pendingTutors"]);
    },
    onError: () => {
      Swal.fire("Error", "Something went wrong.", "error");
    },
  });

  // Reject mutation
  const rejectMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.patch(`/tutor-applications/reject/${id}`);
    },
    onSuccess: () => {
      Swal.fire("Rejected!", "Tutor application rejected", "success");
      queryClient.invalidateQueries(["pendingTutors"]);
    },
    onError: () => {
      Swal.fire("Error", "Something went wrong.", "error");
    },
  });

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="overflow-x-auto max-w-5xl mx-auto my-10">
      {applications.length === 0 ? (
        <h2 className="text-2xl font-bold mb-4 text-center">
          No Pending Tutor Applications
        </h2>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Expertise</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((tutor) => (
              <tr key={tutor._id}>
                <td>{tutor.name}</td>
                <td>{tutor.email}</td>
                <td>{tutor.phone}</td>
                <td>{tutor.expertise}</td>
                <td className="flex gap-2">
                  <button
                    className="btn btn-xs btn-info"
                    onClick={() => setSelectedTutor(tutor)}
                  >
                    View
                  </button>
                  <button
                    className="btn btn-xs btn-success"
                    onClick={async () => {
                      const result = await Swal.fire({
                        title: "Are you sure?",
                        text: "You want to approve this tutor?",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonColor: "#16a34a", // Tailwind green-600
                        cancelButtonColor: "#d33",
                        confirmButtonText: "Yes, approve",
                      });
                      if (result.isConfirmed) {
                        approveMutation.mutate({
                          id: tutor._id,
                          email: tutor.email,
                        });
                      }
                    }}
                  >
                    Approve
                  </button>
                  <button
                    className="btn btn-xs btn-error"
                    onClick={async () => {
                      const result = await Swal.fire({
                        title: "Are you sure?",
                        text: "You want to reject this tutor?",
                        icon: "warning",
                        showCancelButton: true,
                        confirmButtonColor: "#d33",
                        cancelButtonColor: "#3085d6",
                        confirmButtonText: "Yes, reject",
                      });
                      if (result.isConfirmed) {
                        rejectMutation.mutate(tutor._id);
                      }
                    }}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal */}
      {selectedTutor && (
        <>
          <input
            type="checkbox"
            id="tutorModal"
            className="modal-toggle"
            checked
            readOnly
          />
          <div className="modal">
            <div className="modal-box">
              <h3 className="font-bold text-lg mb-2">{selectedTutor.name}</h3>
              <p>
                <strong>Email:</strong> {selectedTutor.email}
              </p>
              <p>
                <strong>Phone:</strong> {selectedTutor.phone}
              </p>
              <p>
                <strong>Bio:</strong> {selectedTutor.bio}
              </p>
              <p>
                <strong>Address:</strong> {selectedTutor.address}
              </p>
              <p>
                <strong>Experience:</strong> {selectedTutor.experience} years
              </p>
              <p>
                <strong>Expertise:</strong> {selectedTutor.expertise}
              </p>
              <div className="modal-action">
                <label
                  htmlFor="tutorModal"
                  className="btn"
                  onClick={() => setSelectedTutor(null)}
                >
                  Close
                </label>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PendingTutors;
