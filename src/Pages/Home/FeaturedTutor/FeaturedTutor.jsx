import React from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxios from '../../../hooks/useAxios';

const FeaturedTutor = () => {
  const axiosSecure = useAxios();

  const { data: tutors = [], isLoading, isError, error } = useQuery({
    queryKey: ['featuredTutors'],
    queryFn: async () => {
      const res = await axiosSecure.get('/users/tutors');
      return res.data;
    }
  });

  if (isLoading) return <div className="text-center">Loading tutors...</div>;
  if (isError) return <div className="text-center text-red-500">Error: {error.message}</div>;

  return (
    <section className="my-12 max-w-7xl mx-auto px-4">
      <h2 className="text-2xl font-semibold mb-6 text-center">Featured Tutors</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {tutors.map(tutor => (
          <div key={tutor._id} className="card shadow bg-base-100">
            <figure className="p-4">
              {tutor.photo ? (
                <img src={tutor.photo} alt={tutor.name} className="rounded-full w-20 h-20 object-cover" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-violet-500 text-white flex items-center justify-center text-lg font-semibold uppercase">
                  {tutor.name?.charAt(0) || tutor.email?.charAt(0)}
                </div>
              )}
            </figure>
            <div className="card-body p-2 items-center text-center">
              <h3 className="font-medium text-sm">{tutor.name}</h3>
              <p className="text-xs text-gray-500">{tutor.email}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedTutor;
