import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";

const CreateNote = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const createNoteMutation = useMutation({
    mutationFn: async () => {
      const res = await axiosSecure.post("/notes", {
        email: user.email,
        title,
        description,
      });
      return res.data;
    },
    onSuccess: () => {
      Swal.fire("Success", "Note created successfully!", "success");
      setTitle("");
      setDescription("");
    },
    onError: () => {
      Swal.fire("Error", "Failed to create note", "error");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "" || description.trim() === "") {
      return Swal.fire("Error", "All fields are required", "error");
    }
    createNoteMutation.mutate();
  };

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Create Note</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            type="email"
            value={user.email}
            readOnly
            className="input input-bordered w-full"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input input-bordered w-full"
            placeholder="Enter note title"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea textarea-bordered w-full"
            placeholder="Enter note description"
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={createNoteMutation.isLoading}
        >
          {createNoteMutation.isLoading ? "Creating..." : "Create Note"}
        </button>
      </form>
    </div>
  );
};

export default CreateNote;
