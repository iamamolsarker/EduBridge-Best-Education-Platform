
import { useQuery } from '@tanstack/react-query';
import useAxios from '../../../hooks/useAxios';
import { useParams } from 'react-router';

const SessionDetails = () => {
  const { id } = useParams();
  const axiosInstance = useAxios();

  const { data: session, isLoading } = useQuery({
    queryKey: ['studySession', id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/study-sessions/${id}`);
      return res.data;
    }
  });

  if (isLoading) return <div>Loading...</div>;

  return (
    <div>
      <h2>{session.title}</h2>
      <p>{session.description}</p>
      {/* Show other fields */}
    </div>
  );
};
export default SessionDetails;
