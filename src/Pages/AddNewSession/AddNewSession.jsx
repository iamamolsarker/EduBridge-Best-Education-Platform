import React from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";

const AddNewSession = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      tutor_name: user?.displayName || '',
      tutor_email: user?.email || '',
      registration_fee: 0 // always starts as 0
    }
  });

  const { mutateAsync, isPending } = useMutation({
    mutationFn: async (data) => {
      // remove status / fee from frontend side; backend handles
      const formData = { ...data };
      const res = await axiosSecure.post("/study-sessions", formData);
      return res.data;
    },
    onSuccess: () => {
      Swal.fire("Submitted!", "Session is under review.", "success");
      reset();
    },
    onError: () => {
      Swal.fire("Error", "Could not create session.", "error");
    }
  });

  const onSubmit = async (data) => {
    await mutateAsync(data);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow rounded my-14 border border-gray-300">
      <h2 className="text-2xl font-semibold mb-4">Add New Session</h2>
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
            placeholder="Learn the basics of JavaScript..."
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

        {/* Registration Fee (readonly, default 0) */}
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
          {isPending ? "Submitting..." : "Submit Session"}
        </button>
      </form>
    </div>
  );
};

export default AddNewSession;
