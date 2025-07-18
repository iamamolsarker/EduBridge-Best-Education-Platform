import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import Loading from "../../Component/Loading/Loading";

const AllTutors = () => {
  const axiosSecure = useAxiosSecure();
  const [selectedTutor, setSelectedTutor] = useState(null);

  // Fetch tutors with approved status
  const { data: tutors = [], isLoading } = useQuery({
    queryKey: ["approvedTutors"],
    queryFn: async () => {
      const res = await axiosSecure.get("/tutor-applications?status=approved");
      return res.data;
    },
  });

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">All Approved Tutors</h2>

      {isLoading ? (
        <Loading></Loading>
      ) : tutors.length === 0 ? (
        <p className="text-center">No tutors found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Expertise</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tutors.map((tutor, index) => (
                <tr key={tutor._id}>
                  <td>{index + 1}</td>
                  <td>{tutor.name}</td>
                  <td>{tutor.email}</td>
                  <td>{tutor.expertise}</td>
                  <td>
                    <button
                      className="btn btn-xs btn-info"
                      onClick={() => setSelectedTutor(tutor)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal to show tutor details */}
      {selectedTutor && (
        <dialog id="tutor_modal" className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">{selectedTutor.name}</h3>
            <p><strong>Email:</strong> {selectedTutor.email}</p>
            <p><strong>Bio:</strong> {selectedTutor.bio}</p>
            <p><strong>Phone:</strong> {selectedTutor.phone}</p>
            <p><strong>Address:</strong> {selectedTutor.address}</p>
            <p><strong>Experience:</strong> {selectedTutor.experience} years</p>
            <p><strong>Expertise:</strong> {selectedTutor.expertise}</p>
            <div className="modal-action">
              <button className="btn btn-sm" onClick={() => setSelectedTutor(null)}>Close</button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default AllTutors;
