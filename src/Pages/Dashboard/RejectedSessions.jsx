import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import Loading from "../../Component/Loading/Loading";

const RejectedSessions = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedReason, setSelectedReason] = useState("");

  // Fetch rejected sessions by tutor
  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["rejectedSessions", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/study-sessions?tutor_email=${user.email}&status=rejected`
      );
      return res.data;
    },
  });

  // Delete session
  const deleteMutation = useMutation({
    mutationFn: async (id) => axiosSecure.delete(`/study-sessions/${id}`),
    onSuccess: () => {
      Swal.fire("Deleted!", "Session deleted.", "success");
      queryClient.invalidateQueries(["rejectedSessions", user?.email]);
    },
    onError: () => Swal.fire("Error", "Failed to delete session.", "error"),
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete this session?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete",
    }).then((result) => {
      if (result.isConfirmed) deleteMutation.mutate(id);
    });
  };

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h2 className="text-2xl font-semibold mb-4">Rejected Sessions</h2>
      {sessions.length === 0 ? (
        <p className="text-center text-gray-500">No rejected sessions found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Reason</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session, idx) => (
                <tr key={session._id}>
                  <td>{idx + 1}</td>
                  <td>{session.title}</td>
                  <td>
                    <button
                      className="btn btn-xs btn-info"
                      onClick={() =>
                        setSelectedReason(
                          session.rejection_reason || "No reason provided"
                        )
                      }
                    >
                      View Reason
                    </button>
                  </td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-xs btn-success"
                      onClick={() => navigate(`/edit-session/${session._id}`)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-xs btn-error"
                      onClick={() => handleDelete(session._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {selectedReason && (
        <dialog id="reason_modal" className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Rejection Reason</h3>
            <p>{selectedReason}</p>
            <div className="modal-action">
              <button
                className="btn btn-sm"
                onClick={() => setSelectedReason("")}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default RejectedSessions;
