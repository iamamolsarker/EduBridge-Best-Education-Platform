import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import Loading from "../../Component/Loading/Loading";

const MySessions = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [selectedSessionId, setSelectedSessionId] = useState(null);
  const [uploadSessionId, setUploadSessionId] = useState(null);
  const [newLinks, setNewLinks] = useState([""]); // start with one field

  // Fetch all sessions for this tutor
  const { data: sessions = [], isLoading } = useQuery({
    queryKey: ["mySessions", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/study-sessions?tutor_email=${user.email}`
      );
      return res.data;
    },
  });

  // Fetch selected session details when modal opens
  const { data: selectedSession, refetch: refetchSelectedSession } = useQuery({
    queryKey: ["studySession", selectedSessionId],
    enabled: !!selectedSessionId,
    queryFn: async () => {
      const res = await axiosSecure.get(`/study-sessions/${selectedSessionId}`);
      return res.data;
    },
  });

  // Add materials mutation
  const addMaterialsMutation = useMutation({
    mutationFn: async ({ id, links }) => {
      const res = await axiosSecure.patch(
        `/study-sessions/${id}/add-materials`,
        { links }
      );
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["mySessions", user?.email]);
      Swal.fire("Success", "Materials added!", "success");
      setUploadSessionId(null);
      setNewLinks([""]);
    },
    onError: () => {
      Swal.fire("Error", "Failed to add materials", "error");
    },
  });

  // Delete single material link
  const removeMaterialMutation = useMutation({
    mutationFn: async ({ id, link }) => {
      const res = await axiosSecure.patch(
        `/study-sessions/${id}/remove-material`,
        { link }
      );
      return res.data;
    },
    onSuccess: async (_, variables) => {
      await refetchSelectedSession(); // refetch modal data
      queryClient.invalidateQueries(["mySessions", user?.email]);
      Swal.fire("Deleted!", "Material removed", "success");
    },
    onError: () => {
      Swal.fire("Error", "Failed to remove material", "error");
    },
  });

  const handleAddMaterialField = () => setNewLinks([...newLinks, ""]);
  const handleRemoveMaterialField = (index) => {
    const updated = [...newLinks];
    updated.splice(index, 1);
    setNewLinks(updated);
  };

  const handleChangeMaterialLink = (index, value) => {
    const updated = [...newLinks];
    updated[index] = value;
    setNewLinks(updated);
  };

  const handleSubmitMaterials = () => {
    const linksToSend = newLinks.filter((link) => link.trim() !== "");
    if (linksToSend.length === 0)
      return Swal.fire("Error", "Add at least one link", "error");
    addMaterialsMutation.mutate({ id: uploadSessionId, links: linksToSend });
  };

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">My Sessions</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>Title</th>
              <th>Registration Fee</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sessions.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center">
                  No sessions found
                </td>
              </tr>
            ) : (
              sessions.map((session) => (
                <tr key={session._id}>
                  <td>{session.title}</td>
                  <td>$ {session.registration_fee}</td>
                  <td>
                    <span
                      className={`badge ${
                        session.status === "approved"
                          ? "badge-success"
                          : "badge-warning"
                      }`}
                    >
                      {session.status}
                    </span>
                  </td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-xs btn-info"
                      onClick={() => setSelectedSessionId(session._id)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-xs btn-warning"
                      onClick={() => navigate(`/edit-session/${session._id}`)}
                    >
                      Edit
                    </button>
                    {session.status === "approved" && (
                      <button
                        className="btn btn-xs btn-success"
                        onClick={() => setUploadSessionId(session._id)}
                      >
                        Upload Materials
                      </button>
                    )}
                    <button
                      className="btn btn-xs btn-error"
                      onClick={async () => {
                        const confirm = await Swal.fire({
                          title: "Delete session?",
                          icon: "warning",
                          showCancelButton: true,
                        });
                        if (confirm.isConfirmed) {
                          await axiosSecure.delete(
                            `/study-sessions/${session._id}`
                          );
                          queryClient.invalidateQueries([
                            "mySessions",
                            user?.email,
                          ]);
                          Swal.fire("Deleted!", "Session removed", "success");
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* View Modal */}
      {selectedSessionId && selectedSession && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">{selectedSession.title}</h3>
            <p>{selectedSession.description}</p>
            <p>
              Status: <strong>{selectedSession.status}</strong>
            </p>
            <h4 className="mt-4 font-semibold">Materials:</h4>
            {selectedSession.materials?.length > 0 ? (
              <ul className="list-disc list-inside space-y-1">
                {selectedSession.materials.map((link, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <a
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      {link}
                    </a>
                    <button
                      className="btn btn-xs btn-error"
                      onClick={() =>
                        removeMaterialMutation.mutate({
                          id: selectedSession._id,
                          link,
                        })
                      }
                    >
                      X
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No materials uploaded</p>
            )}
            <div className="modal-action">
              <button
                className="btn btn-sm"
                onClick={() => setSelectedSessionId(null)}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}

      {/* Upload Material Modal */}
      {uploadSessionId && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Upload Materials</h3>
            {newLinks.map((link, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  value={link}
                  onChange={(e) =>
                    handleChangeMaterialLink(index, e.target.value)
                  }
                  placeholder="Google Drive link"
                  className="input input-bordered w-full"
                />
                <button
                  className="btn btn-xs btn-error"
                  onClick={() => handleRemoveMaterialField(index)}
                >
                  ✕
                </button>
              </div>
            ))}
            <button
              className="btn btn-xs mb-2"
              onClick={handleAddMaterialField}
            >
              + Add another
            </button>
            <div className="modal-action">
              <button
                className="btn btn-success"
                onClick={handleSubmitMaterials}
              >
                Submit
              </button>
              <button
                className="btn"
                onClick={() => {
                  setUploadSessionId(null);
                  setNewLinks([""]);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default MySessions;
