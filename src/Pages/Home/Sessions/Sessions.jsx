import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxios from "../../../hooks/useAxios";
import { Link } from "react-router";
import Loading from "../../../Component/Loading/Loading";

const Sessions = () => {
  const axiosSecure = useAxios();

  const {
    data: sessions = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["approvedStudySessions"],
    queryFn: async () => {
      const res = await axiosSecure.get("/study-sessions/approved");
      return res.data;
    },
  });

  if (isLoading) return <Loading></Loading>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-14">
      <h2 className="my-6 text-3xl font-bold text-center">Featured Session</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => {
          // check registration time
          const now = new Date();
          const regStart = session?.registration_start_date
            ? new Date(session.registration_start_date)
            : null;
          const regEnd = session?.registration_end_date
            ? new Date(session.registration_end_date)
            : null;
          let registrationStatus = "upcoming"; // default
          if (regStart && regEnd) {
            if (now < regStart) {
              registrationStatus = "upcoming";
            } else if (now >= regStart && now <= regEnd) {
              registrationStatus = "ongoing";
            } else if (now > regEnd) {
              registrationStatus = "closed";
            }
          } else {
            // fallback if dates are missing, consider it closed or ongoing as you prefer
            registrationStatus = "closed";
          }

          return (
            <div
              key={session._id}
              className="card bg-base-100 shadow border border-gray-300"
            >
              <div className="card-body">
                <h2 className="card-title">{session.title}</h2>
                <p>
                  {session.description?.split(" ").length > 15
                    ? session.description.split(" ").slice(0, 15).join(" ") +
                      " ..."
                    : session.description}
                </p>
                <p className="text-xs">Tutor: {session.tutor_name}</p>
                <p className="text-xs">
                  Registration ends: {regEnd.toLocaleDateString()}
                </p>

                {/* show ongoing/closed badge */}
                <div className="flex justify-between my-6">
                  <div>
                    {registrationStatus === "ongoing" && (
                      <span className="badge badge-success">Ongoing</span>
                    )}
                    {registrationStatus === "upcoming" && (
                      <span className="badge badge-warning">Upcoming</span>
                    )}
                    {registrationStatus === "closed" && (
                      <span className="badge badge-error">Closed</span>
                    )}
                  </div>

                  {/* optional: registration fee */}
                  {session.registration_fee > 0 ? (
                    <span className="badge badge-outline">
                      Price: ${session.registration_fee}
                    </span>
                  ) : (
                    <span className="badge badge-outline">Free</span>
                  )}
                </div>

                <div className="card-actions justify-end">
                  <Link
                    to={`/study-sessions/${session._id}`}
                    className="w-full p-4 bg-gradient-to-bl from-violet-500 to-fuchsia-500 text-white text-center font-bold"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="text-center">
        <Link
          className="inline-block mt-7 py-2 px-6 bg-gradient-to-bl from-violet-500 to-fuchsia-500 text-white text-center font-bold"
          to="/study-sessions"
        >
          All Session
        </Link>
      </div>
    </div>
  );
};

export default Sessions;
