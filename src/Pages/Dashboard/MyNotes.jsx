import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Loading from "../../Component/Loading/Loading";

const MyNotes = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const [selectedNote, setSelectedNote] = useState(null); // for view
  const [editNote, setEditNote] = useState(null); // for edit modal
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // Fetch notes
  const { data: notes = [], isLoading } = useQuery({
    queryKey: ["notes", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/notes?email=${user.email}`);
      return res.data;
    }
  });

  // Edit mutation
  const editMutation = useMutation({
    mutationFn: async ({ id, title, description }) => {
      return await axiosSecure.patch(`/notes/${id}`, { title, description });
    },
    onSuccess: () => {
      Swal.fire("Success", "Note updated!", "success");
      setEditNote(null);
      queryClient.invalidateQueries(["notes", user?.email]);
    },
    onError: () => {
      Swal.fire("Error", "Failed to update note", "error");
    }
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.delete(`/notes/${id}`);
    },
    onSuccess: () => {
      Swal.fire("Deleted!", "Note removed", "success");
      queryClient.invalidateQueries(["notes", user?.email]);
    },
    onError: () => {
      Swal.fire("Error", "Failed to delete note", "error");
    }
  });

  const handleEdit = (note) => {
    setEditNote(note);
    setEditTitle(note.title);
    setEditDescription(note.description);
  };

  const handleSubmitEdit = () => {
    if (editTitle.trim() === "" || editDescription.trim() === "") {
      return Swal.fire("Error", "All fields are required", "error");
    }
    editMutation.mutate({ id: editNote._id, title: editTitle, description: editDescription });
  };

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">My Notes</h2>
      {notes.length === 0 ? (
        <p className="text-gray-500">You haven't created any notes yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes.map(note => (
            <div key={note._id} className="card bg-base-100 shadow-md p-4">
              <h3 className="font-bold mb-2">{note.title}</h3>
              <p className="text-gray-600 mb-4">{note.description.slice(0, 50)}{note.description.length > 50 ? "..." : ""}</p>
              <div className="flex gap-2">
                <button className="btn btn-xs btn-info" onClick={() => setSelectedNote(note)}>View</button>
                <button className="btn btn-xs btn-warning" onClick={() => handleEdit(note)}>Edit</button>
                <button className="btn btn-xs btn-error" onClick={() => {
                  Swal.fire({ title: "Delete note?", icon: "warning", showCancelButton: true }).then(res => {
                    if (res.isConfirmed) deleteMutation.mutate(note._id);
                  });
                }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View Modal */}
      {selectedNote && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-2">{selectedNote.title}</h3>
            <p>{selectedNote.description}</p>
            <div className="modal-action">
              <button className="btn btn-sm" onClick={() => setSelectedNote(null)}>Close</button>
            </div>
          </div>
        </dialog>
      )}

      {/* Edit Modal */}
      {editNote && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-2">Edit Note</h3>
            <input
              className="input input-bordered w-full mb-2"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
            />
            <textarea
              className="textarea textarea-bordered w-full"
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
            />
            <div className="modal-action">
              <button className="btn btn-success btn-sm" onClick={handleSubmitEdit}>
                Save
              </button>
              <button className="btn btn-sm" onClick={() => setEditNote(null)}>Cancel</button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default MyNotes;