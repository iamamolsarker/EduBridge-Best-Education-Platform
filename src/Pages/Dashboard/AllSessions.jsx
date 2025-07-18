import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import Loading from "../../Component/Loading/Loading";

const AllSessions = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const [selectedSession, setSelectedSession] = useState(null); // for view details
  const [selectedMaterialsSessionId, setSelectedMaterialsSessionId] = useState(null); // for view materials

  // Fetch all approved sessions
  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["approvedSessions"],
    queryFn: async () => {
      const res = await axiosSecure.get("/study-sessions?status=approved");
      return res.data;
    },
  });

  // Fetch single session details (for materials)
  const { data: materialsSession, refetch: refetchMaterialsSession } = useQuery({
    queryKey: ["materialsSession", selectedMaterialsSessionId],
    enabled: !!selectedMaterialsSessionId,
    queryFn: async () => {
      const res = await axiosSecure.get(`/study-sessions/${selectedMaterialsSessionId}`);
      return res.data;
    },
  });

  // Mutation to delete a session
  const deleteSessionMutation = useMutation({
    mutationFn: async (id) => await axiosSecure.delete(`/study-sessions/${id}`),
    onSuccess: () => {
      Swal.fire("Deleted!", "Session has been deleted.", "success");
      queryClient.invalidateQueries(["approvedSessions"]);
    },
    onError: () => {
      Swal.fire("Error", "Could not delete the session.", "error");
    },
  });

  // Mutation to remove a single material
  const removeMaterialMutation = useMutation({
    mutationFn: async ({ id, link }) =>
      await axiosSecure.patch(`/study-sessions/${id}/remove-material`, { link }),
    onSuccess: () => {
      refetchMaterialsSession(); // refetch materials list
      queryClient.invalidateQueries(["approvedSessions"]); // optional, if needed
      Swal.fire("Deleted!", "Material removed.", "success");
    },
    onError: () => {
      Swal.fire("Error", "Could not remove material.", "error");
    },
  });

  // Confirm & delete session
  const handleDeleteSession = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the session.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        deleteSessionMutation.mutate(id);
      }
    });
  };

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">All Approved Sessions</h2>
      {sessions.length === 0 ? (
        <p className="text-center text-gray-500">No approved sessions found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Tutor Name</th>
                <th>Registration Period</th>
                <th>Fee</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session, index) => (
                <tr key={session._id}>
                  <td>{index + 1}</td>
                  <td>{session.title}</td>
                  <td>{session.tutor_name}</td>
                  <td>
                    {new Date(session.registration_start_date).toLocaleDateString()} -{" "}
                    {new Date(session.registration_end_date).toLocaleDateString()}
                  </td>
                  <td>${session.registration_fee}</td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-xs btn-info"
                      onClick={() => setSelectedSession(session)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-xs btn-primary"
                      onClick={() => setSelectedMaterialsSessionId(session._id)}
                    >
                      View Materials
                    </button>
                    <button
                      className="btn btn-xs btn-error"
                      onClick={() => handleDeleteSession(session._id)}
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

      {/* View Details Modal */}
      {selectedSession && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-xl">
            <h3 className="font-bold text-lg mb-4">Session Details</h3>
            <p><strong>Title:</strong> {selectedSession.title}</p>
            <p><strong>Description:</strong> {selectedSession.description}</p>
            <p><strong>Tutor:</strong> {selectedSession.tutor_name} ({selectedSession.tutor_email})</p>
            <p><strong>Registration:</strong> {new Date(selectedSession.registration_start_date).toLocaleDateString()} - {new Date(selectedSession.registration_end_date).toLocaleDateString()}</p>
            <p><strong>Class:</strong> {new Date(selectedSession.class_start_date).toLocaleDateString()} - {new Date(selectedSession.class_end_date).toLocaleDateString()}</p>
            <p><strong>Duration:</strong> {selectedSession.session_duration}</p>
            <p><strong>Fee:</strong> ${selectedSession.registration_fee}</p>
            <div className="modal-action">
              <button className="btn btn-sm" onClick={() => setSelectedSession(null)}>Close</button>
            </div>
          </div>
        </dialog>
      )}

      {/* View Materials Modal */}
      {selectedMaterialsSessionId && materialsSession && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-xl">
            <h3 className="font-bold text-lg mb-4">Session Materials</h3>
            {materialsSession.materials?.length > 0 ? (
              <ul className="list-disc list-inside">
                {materialsSession.materials.map((link, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <a href={link} target="_blank" rel="noreferrer" className="link">{link}</a>
                    <button
                      className="btn btn-xs btn-error"
                      onClick={() =>
                        removeMaterialMutation.mutate({
                          id: materialsSession._id,
                          link
                        })
                      }
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No materials uploaded.</p>
            )}
            <div className="modal-action">
              <button className="btn btn-sm" onClick={() => setSelectedMaterialsSessionId(null)}>Close</button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default AllSessions;
