import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxios from "../../../hooks/useAxios";
import { useNavigate, useParams } from "react-router";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";

const SessionDetails = () => {
  const { id } = useParams();
  const axiosInstance = useAxios();
  const navigate = useNavigate();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: session, isLoading } = useQuery({
    queryKey: ["studySession", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/study-sessions/${id}`);
      return res.data;
    },
  });
  console.log(session);

  //check if the registration is closed ongoing or upcoming

  const now = new Date();
  const regStart = session?.registration_start_date
    ? new Date(session.registration_start_date)
    : null;
  const regEnd = session?.registration_end_date
    ? new Date(session.registration_end_date)
    : null;

  let registrationStatus = "closed"; // default

  if (regStart && regEnd) {
    if (now < regStart) {
      registrationStatus = "upcoming";
    } else if (now >= regStart && now <= regEnd) {
      registrationStatus = "ongoing";
    } else {
      registrationStatus = "closed";
    }
  }

  // check the user role to disable booking button
  const { data: userInfo, isLoading: loadingUsers } = useQuery({
    queryKey: ["userInfo", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosInstance.get(`/users/${user.email}`);
      console.log(res.data);
      return res.data;
    },
  });
  console.log(userInfo)

  // check if the student have already booked a session by session id and student email
  const { data: bookedInfo, isPending: bookingLoading } = useQuery({
    queryKey: ["bookedInfo", id, user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosInstance.get(
        `/booked-session/${id}/${user.email}`
      );
      return res.data;
    },
  });
  console.log("bookedInfo:", bookedInfo, id, user.email);

  if (loadingUsers || isLoading || bookingLoading) return <div>Loading...</div>;

  const handleBookSession = async () => {
    if (session.registration_fee === 0) {
      // booked session api call if session is free
      try {
        const bookingRes = await axiosInstance.post("/booked-session", {
          sessionId: id,
          booked_by: user.email,
          booked_at: new Date().toISOString(),
        });
        //sweetalert2

        if (bookingRes.data.insertedId) {
          Swal.fire({
            title: "You Successfully Booked the session!",
            icon: "success",
          });
          // Refetch booking info to update UI
          queryClient.invalidateQueries(["bookedInfo", id, user.email]);
        }
      } catch (error) {
        console.log(error);
      }
    } else {
      navigate(`/payment/${id}`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-20 border border-gray-400 rounded-2xl p-6">
      <h2 className="text-2xl font-bold">{session.title}</h2>
      <p className="my-4">{session.description}</p>
      <div className="flex justify-between">
        <p>
          Registration Start:{" "}
          {new Date(session.registration_start_date).toLocaleDateString()}
        </p>
        <p>
          Registration Ends:{" "}
          {new Date(session.registration_end_date).toLocaleDateString()}
        </p>
      </div>
      <div className="flex justify-between my-6">
        <p>
          Class Start: {new Date(session.class_start_date).toLocaleDateString()}
        </p>
        <p>
          Class Ends: {new Date(session.class_end_date).toLocaleDateString()}
        </p>
        <p>Session Duration: {session.session_duration}</p>
      </div>
      <button
        onClick={handleBookSession}
        disabled={
          registrationStatus === "closed" ||
          registrationStatus === "upcoming" ||
          userInfo?.role !== "student" ||
          bookedInfo?.booked
        }
        className={`btn w-full p-4 bg-gradient-to-bl from-violet-500 to-fuchsia-500 text-white font-bold
    ${
      registrationStatus === "closed" ||
      registrationStatus === "upcoming" ||
      userInfo?.role !== "student" ||
      bookedInfo?.booked
        ? "opacity-50 cursor-not-allowed"
        : ""
    }`}
      >
        {registrationStatus === "closed"
          ? "Registration Closed"
          : registrationStatus === "upcoming"
          ? "Registration Upcoming"
          : bookedInfo?.booked
          ? "Already Booked"
          : userInfo?.role !== "student"
          ? "Booking Disabled (Only Students)"
          : session.registration_fee > 0
          ? `Pay $${session.registration_fee}`
          : "Book for Free"}
      </button>
    </div>
  );
};
export default SessionDetails;
