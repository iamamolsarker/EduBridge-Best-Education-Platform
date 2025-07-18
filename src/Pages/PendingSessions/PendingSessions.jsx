import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import Loading from "../../Component/Loading/Loading";

const PendingSessions = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [selectedSession, setSelectedSession] = useState(null);

  // Fetch pending sessions
  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["pendingSessions"],
    queryFn: async () => {
      const res = await axiosSecure.get("/study-sessions?status=pending");
      return res.data;
    }
  });

//   // Approve mutation
  const approveMutation = useMutation({
  mutationFn: async ({ id, registration_fee }) => {
    const res = await axiosSecure.patch(`/study-sessions/${id}/approve`, { registration_fee });
    return res.data;
  },
  onSuccess: () => {
    queryClient.invalidateQueries(["pendingSessions"]);
    Swal.fire("Success", "Session approved", "success");
  },
  onError: () => Swal.fire("Error", "Could not approve", "error")
});

const handleApprove = (id) => {
  Swal.fire({
    title: "Is the session Free or Paid?",
    input: "radio",
    inputOptions: {
      free: "Free",
      paid: "Paid"
    },
    inputValidator: (value) => {
      if (!value) return "Please select an option!";
    },
    showCancelButton: true
  }).then((choice) => {
    if (choice.isConfirmed && choice.value) {
      if (choice.value === "paid") {
        // ask for amount
        Swal.fire({
          title: "Enter the amount",
          input: "number",
          inputPlaceholder: "e.g., 100",
          inputValidator: (value) => {
            if (!value || Number(value) <= 0) {
              return "Please enter a valid amount";
            }
          },
          showCancelButton: true
        }).then((amountRes) => {
          if (amountRes.isConfirmed && amountRes.value) {
            approveMutation.mutate({ id, registration_fee: amountRes.value });
          }
        });
      } else {
        // free → amount = 0
        approveMutation.mutate({ id, registration_fee: 0 });
      }
    }
  });
};


  // Reject mutation
  const rejectMutation = useMutation({
    mutationFn: async ({ id, reason }) => {
      const res = await axiosSecure.patch(`/study-sessions/${id}/reject`, { reason });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["pendingSessions"]);
      Swal.fire("Rejected", "Session rejected with reason", "success");
    },
    onError: () => Swal.fire("Error", "Could not reject", "error")
  });

  const handleReject = (id) => {
    Swal.fire({
      title: "Reject Reason",
      input: "textarea",
      inputPlaceholder: "Enter rejection reason...",
      showCancelButton: true
    }).then((result) => {
      if (result.isConfirmed && result.value.trim()) {
        rejectMutation.mutate({ id, reason: result.value.trim() });
      }
    });
  };

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Pending Study Sessions</h2>
      {sessions.length === 0 ? (
        <p className="text-center">No pending sessions found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Tutor</th>
                <th>Registration End</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session, index) => (
                <tr key={session._id}>
                  <td>{index + 1}</td>
                  <td>{session.title}</td>
                  <td>{session.tutor_name}</td>
                  <td>{new Date(session.registration_end_date).toLocaleDateString()}</td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-xs btn-info"
                      onClick={() => setSelectedSession(session)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-xs btn-success"
                      onClick={() => handleApprove(session._id)}
                    >
                      Approve
                    </button>
                    <button
                      className="btn btn-xs btn-error"
                      onClick={() => handleReject(session._id)}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal for details */}
      {selectedSession && (
        <dialog id="view_modal" className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Session Details</h3>
            <p><strong>Title:</strong> {selectedSession.title}</p>
            <p><strong>Description:</strong> {selectedSession.description}</p>
            <p><strong>Tutor:</strong> {selectedSession.tutor_name} ({selectedSession.tutor_email})</p>
            <p><strong>Registration:</strong> {new Date(selectedSession.registration_start_date).toLocaleDateString()} - {new Date(selectedSession.registration_end_date).toLocaleDateString()}</p>
            <p><strong>Class Dates:</strong> {new Date(selectedSession.class_start_date).toLocaleDateString()} - {new Date(selectedSession.class_end_date).toLocaleDateString()}</p>
            <p><strong>Duration:</strong> {selectedSession.session_duration}</p>
            <p><strong>Fee:</strong> ${selectedSession.registration_fee}</p>
            <div className="modal-action">
              <button className="btn btn-sm" onClick={() => setSelectedSession(null)}>Close</button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default PendingSessions;
