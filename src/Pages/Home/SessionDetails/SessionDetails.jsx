import { useQuery } from "@tanstack/react-query";
import useAxios from "../../../hooks/useAxios";
import { useNavigate, useParams } from "react-router";
import useAuth from "../../../hooks/useAuth";

const SessionDetails = () => {
  const { id } = useParams();
  const axiosInstance = useAxios();
  const navigate = useNavigate()
  const {user} = useAuth()

  const { data: session, isLoading } = useQuery({
    queryKey: ["studySession", id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/study-sessions/${id}`);
      return res.data;
    },
  });

  if (isLoading) return <div>Loading...</div>;

  const handleBookSession = async () => {
    if(session.registration_fee === 0){
      // booked session api call if session is free
      console.log('api call');
      try{
        const bookingRes = await axiosInstance.post('/booked-session', {
        sessionId : id,
        booked_by : user.email,
        booked_at: new Date().toISOString()
      })
      //sweetalert2
      console.log('session booked successfully', bookingRes.data);

      } catch (error){
        console.log(error);
      }
    }
    else{
      navigate(`/payment/${id}`)
    }
  }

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
        <p>
          Session Duration: {session.session_duration}
        </p>
      </div>
      <button onClick={handleBookSession} className="w-full p-4 bg-gradient-to-bl from-violet-500 to-fuchsia-500 text-white text-center font-bold">{session.registration_fee > 0 ? `Pay $${session.registration_fee}` : 'Book for free'}</button>
    </div>
  );
};
export default SessionDetails;
