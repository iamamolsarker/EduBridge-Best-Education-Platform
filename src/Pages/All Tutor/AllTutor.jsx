import React from "react";
import { useQuery } from "@tanstack/react-query";
import useAxios from "../../hooks/useAxios";
import Loading from "../../Component/Loading/Loading";

const AllTutor = () => {
  const axiosIntance = useAxios();

  const {
    data: tutors = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["tutors"],
    queryFn: async () => {
      const res = await axiosIntance.get("/tutor-applications/tutors");
      console.log(res.data);
      return res.data;
    },
  });

  if (isLoading) return <Loading></Loading>;
  if (isError)
    return <p className="text-center text-red-500">Failed to load tutors.</p>;

  return (
    <div className="max-w-6xl mx-auto p-4 my-24">
      <h2 className="text-2xl font-semibold mb-4">All Tutors</h2>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 ">
        {tutors.map((tutor) => (
          <div
            key={tutor._id}
            className="bg-white rounded-xl shadow-md p-4 flex flex-col justify-between border border-gray-300"
          >
            <div className="space-y-2">
              <h3 className="text-lg font-semibold mb-1">
                {tutor.name || "Unnamed Tutor"}
              </h3>
              <p className="text-gray-600 text-xs">{tutor.bio}</p>
              <p className="text-gray-600 text-xs">{tutor.email}</p>
              <p className="text-gray-500 text-xs mt-2">Experience: {tutor.experience} Years</p>
              <p className="text-gray-500 text-xs mt-2">Expertise: {tutor.expertise} </p>
              <div className="flex justify-between">
                <p className="text-gray-700 text-xs mt-2 font-semibold"> {tutor.address} </p>
                <p className="text-gray-700 text-xs mt-2 font-semibold"> {tutor.phone} </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTutor;
