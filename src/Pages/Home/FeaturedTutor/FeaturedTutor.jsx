import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxios from "../../../hooks/useAxios";
import { Link } from "react-router";
import Loading from "../../../Component/Loading/Loading";

const FeaturedTutor = () => {
  const axiosSecure = useAxios();

  const {
    data: tutors = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["featuredTutors"],
    queryFn: async () => {
      const res = await axiosSecure.get("/tutor-applications/fetured");
      return res.data;
    },
  });

  if (isLoading) return <Loading></Loading>;
  if (isError)
    return (
      <div className="text-center text-red-500">Error: {error.message}</div>
    );

  return (
    <section className="my-12 max-w-7xl mx-auto px-4 text-center">
      <h2 className="my-6 text-3xl font-bold text-center">Featured Tutors</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tutors.map((tutor) => (
          <div key={tutor._id} className="card shadow bg-base-100 border border-gray-300">
            <figure className="p-4">
              {tutor.photo ? (
                <img
                  src={tutor.photo}
                  alt={tutor.name}
                  className="rounded-full w-20 h-20 object-cover"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-violet-500 text-white flex items-center justify-center text-lg font-semibold uppercase">
                  {tutor.name?.charAt(0) || tutor.email?.charAt(0)}
                </div>
              )}
            </figure>
            <div className="card-body p-2 text-center">
              <h3 className="font-medium text-sm">{tutor.name}</h3>
              <p className="text-xs text-gray-500">{tutor.email}</p>
              <div className="flex justify-between">
                <p className="text-gray-500 text-xs mt-2">
                  Experience: {tutor.experience} Years
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  Expertise: {tutor.expertise}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-gray-700 text-xs mt-2 font-semibold">
                  
                  {tutor.address}
                </p>
                <p className="text-gray-700 text-xs mt-2 font-semibold">
                  
                  {tutor.phone}
                </p>
              </div>
            </div>
          </div>
        ))}
        
      </div>
      <Link className="inline-block mt-7 py-2 px-6 bg-gradient-to-bl from-violet-500 to-fuchsia-500 text-white text-center font-bold" to="/all-tutor">All Tutor</Link>
    </section>
  );
};

export default FeaturedTutor;
