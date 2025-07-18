import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Loading from "../../Component/Loading/Loading";

const MyBookedSessions = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const [selectedSession, setSelectedSession] = useState(null);
  const [reviewText, setReviewText] = useState("");

  // Get booked sessions with sessionInfo joined
  const { data: bookedSessions = [], isLoading } = useQuery({
    queryKey: ["bookedSessions", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/my-booked-sessions?student_email=${user.email}`
      );
      console.log(res.data);
      return res.data;
    },
  });

  // Add review mutation
  const addReviewMutation = useMutation({
    mutationFn: async ({ sessionId, text }) => {
      return await axiosSecure.post("/reviews", {
        sessionId,
        text,
        student_name: user.displayName,
        student_email: user.email,
      });
    },
    onSuccess: () => {
      Swal.fire("Success", "Review submitted!", "success");
      setReviewText("");
      setSelectedSession(null);
    },
    onError: () => {
      Swal.fire("Error", "Could not submit review.", "error");
    },
  });

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">My Booked Sessions</h2>
      {bookedSessions.length === 0 ? (
        <p className="text-center text-gray-500">
          You haven't booked any sessions yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Title</th>
                <th>Fee</th>
                <th>Class Start</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookedSessions.map((bs) => (
                <tr key={bs._id}>
                  <td>{bs.sessionInfo.title}</td>
                  <td>${bs.sessionInfo.registration_fee}</td>
                  <td>
                    {new Date(
                      bs.sessionInfo.class_start_date
                    ).toLocaleDateString()}
                  </td>
                  <td>
                    <button
                      className="btn btn-xs btn-info"
                      onClick={() => setSelectedSession(bs.sessionInfo)}
                    >
                      View Details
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
            <h3 className="font-bold text-lg mb-2">{selectedSession.title}</h3>
            <p>{selectedSession.description}</p>
            <p>
              <strong>Tutor:</strong> {selectedSession.tutor_name} (
              {selectedSession.tutor_email})
            </p>
            <p>
              <strong>Registration Fee:</strong> $
              {selectedSession.registration_fee}
            </p>
            <p>
              <strong>Class Start:</strong>{" "}
              {new Date(selectedSession.class_start_date).toLocaleDateString()}
            </p>
            <p>
              <strong>Duration:</strong> {selectedSession.session_duration}
            </p>

            <h4 className="mt-3 font-semibold">Materials:</h4>
            {selectedSession.materials?.length > 0 ? (
              <ul className="list-disc list-inside">
                {selectedSession.materials.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link}
                      target="_blank"
                      rel="noreferrer"
                      className="link"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No materials uploaded</p>
            )}

            {/* Add Review */}
            <div className="mt-4">
              <textarea
                className="textarea textarea-bordered w-full"
                placeholder="Write your review here..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              />
              <button
                className="btn btn-sm mt-2 btn-success"
                onClick={() => {
                  if (reviewText.trim().length < 3) {
                    return Swal.fire(
                      "Error",
                      "Review must be at least 3 characters",
                      "error"
                    );
                  }
                  addReviewMutation.mutate({
                    sessionId: selectedSession._id,
                    text: reviewText,
                  });
                  console.log(selectedSession._id);
                }}
              >
                Submit Review
              </button>
            </div>

            <div className="modal-action">
              <button
                className="btn btn-sm"
                onClick={() => setSelectedSession(null)}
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

export default MyBookedSessions;
