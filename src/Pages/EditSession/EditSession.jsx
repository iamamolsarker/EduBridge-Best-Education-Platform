import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";
import Loading from "../../Component/Loading/Loading";

const EditSession = () => {
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();
  const { id } = useParams();

  // Fetch existing session data by id
  const { data: session, isLoading } = useQuery({
    queryKey: ["studySession", id],
    queryFn: async () => {
      const res = await axiosSecure.get(`/study-sessions/${id}`);
      return res.data;
    },
  });

  // RHF setup with default values
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  // When session data arrives, fill the form
  useEffect(() => {
    if (session) {
      reset({
        title: session.title,
        description: session.description,
        tutor_name: session.tutor_name,
        tutor_email: session.tutor_email,
        registration_start_date: session.registration_start_date?.slice(0,16),
        registration_end_date: session.registration_end_date?.slice(0,16),
        class_start_date: session.class_start_date?.slice(0,16),
        class_end_date: session.class_end_date?.slice(0,16),
        session_duration: session.session_duration,
        registration_fee: session.registration_fee || 0
      });
    }
  }, [session, reset]);

  // Mutation for updating session (status: pending + clear rejection_reason)
  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (data) => {
      const res = await axiosSecure.patch(`/study-sessions/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      Swal.fire("Resubmitted!", "Session is now pending review.", "success");
      navigate("/dashboard/my-sessions"); // or wherever you want
    },
    onError: () => {
      Swal.fire("Error", "Could not update session.", "error");
    }
  });

  const onSubmit = async (data) => {
    await mutateAsync(data);
  };

  if (isLoading) return <Loading></Loading>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow rounded my-10">
      <h2 className="text-2xl font-semibold mb-4">Edit Session</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            {...register("title", { required: "Title is required" })}
            className="input input-bordered w-full"
            placeholder="Intro to JavaScript"
          />
          {errors.title && <p className="text-red-500">{errors.title.message}</p>}
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            {...register("description", { required: "Description is required" })}
            className="textarea textarea-bordered w-full"
            placeholder="Learn the basics..."
          />
          {errors.description && <p className="text-red-500">{errors.description.message}</p>}
        </div>

        {/* Tutor Name (readonly) */}
        <div>
          <label className="block mb-1 font-medium">Tutor Name</label>
          <input
            {...register("tutor_name")}
            className="input input-bordered w-full"
            readOnly
          />
        </div>

        {/* Tutor Email (readonly) */}
        <div>
          <label className="block mb-1 font-medium">Tutor Email</label>
          <input
            {...register("tutor_email")}
            className="input input-bordered w-full"
            readOnly
          />
        </div>

        {/* Registration Start Date */}
        <div>
          <label className="block mb-1 font-medium">Registration Start Date</label>
          <input
            type="datetime-local"
            {...register("registration_start_date", { required: "Required" })}
            className="input input-bordered w-full"
          />
          {errors.registration_start_date && <p className="text-red-500">{errors.registration_start_date.message}</p>}
        </div>

        {/* Registration End Date */}
        <div>
          <label className="block mb-1 font-medium">Registration End Date</label>
          <input
            type="datetime-local"
            {...register("registration_end_date", { required: "Required" })}
            className="input input-bordered w-full"
          />
          {errors.registration_end_date && <p className="text-red-500">{errors.registration_end_date.message}</p>}
        </div>

        {/* Class Start Date */}
        <div>
          <label className="block mb-1 font-medium">Class Start Date</label>
          <input
            type="datetime-local"
            {...register("class_start_date", { required: "Required" })}
            className="input input-bordered w-full"
          />
          {errors.class_start_date && <p className="text-red-500">{errors.class_start_date.message}</p>}
        </div>

        {/* Class End Date */}
        <div>
          <label className="block mb-1 font-medium">Class End Date</label>
          <input
            type="datetime-local"
            {...register("class_end_date", { required: "Required" })}
            className="input input-bordered w-full"
          />
          {errors.class_end_date && <p className="text-red-500">{errors.class_end_date.message}</p>}
        </div>

        {/* Session Duration */}
        <div>
          <label className="block mb-1 font-medium">Session Duration</label>
          <input
            placeholder="e.g., 2 weeks"
            {...register("session_duration", { required: "Required" })}
            className="input input-bordered w-full"
          />
          {errors.session_duration && <p className="text-red-500">{errors.session_duration.message}</p>}
        </div>

        {/* Registration Fee (readonly) */}
        <div>
          <label className="block mb-1 font-medium">Registration Fee</label>
          <input
            type="number"
            {...register("registration_fee")}
            className="input input-bordered w-full"
            readOnly
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="btn w-full bg-gradient-to-bl from-violet-500 to-fuchsia-500 text-white font-semibold"
        >
          {isPending ? "Updating..." : "Update & Resubmit"}
        </button>
      </form>
    </div>
  );
};

export default EditSession;
