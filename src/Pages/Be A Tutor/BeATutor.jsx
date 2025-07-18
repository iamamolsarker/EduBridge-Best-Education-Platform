import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Swal from "sweetalert2";
import Loading from "../../Component/Loading/Loading";

const BeATutor = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.displayName || "",
      email: user?.email || "",
      bio: "",
      phone: "",
      address: "",
      experience: "",
      expertise: "",
    },
  });

  const queryClient = useQueryClient();

  // get tutor application info of a user

  const { data: applicationInfo, isLoading: loadingApplication } = useQuery({
    queryKey: ["tutorApplication", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/tutor-applications/${user.email}`);
      console.log(res.data);
      return res.data;
    },
  });
  // show default value
  useEffect(() => {
    if (applicationInfo) {
      reset({
        name: applicationInfo.name || user?.displayName || "",
        email: applicationInfo.email || user?.email || "",
        bio: applicationInfo.bio || "",
        phone: applicationInfo.phone || "",
        address: applicationInfo.address || "",
        experience: applicationInfo.experience || "",
        expertise: applicationInfo.expertise || "",
      });
    }
  }, [applicationInfo, user, reset]);

  // Mutation to post tutor data
  const createMutation = useMutation({
    mutationFn: async (formData) => {
      const res = await axiosSecure.post("/tutor-applications", formData);
      return res.data;
    },
    onSuccess: () => {
      
      Swal.fire("Submitted!", "Your application is under review.", "success");
      reset();

      queryClient.invalidateQueries(["tutorApplication", user?.email]);
    },
    onError: (error) => {
      console.error(error);
      Swal.fire("Error", "Something went wrong.", "error");
    },
  });

  const updateMutation = useMutation({
  mutationFn: async ({ id, tutorData }) => {
    const res = await axiosSecure.patch(`/tutor-applications/${id}`, tutorData);
    return res.data;
  },
  onSuccess: () => {
    Swal.fire("Updated!", "Your updated application is under review.", "success");
    queryClient.invalidateQueries(["tutorApplication", user?.email]);
  },
  onError: (error) => {
    console.error(error);
    Swal.fire("Error", "Something went wrong.", "error");
  },
});

  const disableForm =
    applicationInfo?.status === "pending" ||
    applicationInfo?.status === "approved";
  const isEditable =
    applicationInfo?.status === "rejected" ||
    applicationInfo?.status === undefined;

  const onSubmit = async (data) => {
    const tutorData = {
      ...data,
      role: "student",
      status: "pending",
    };
    if (applicationInfo?._id) {
    // already exists, do PATCH
    await updateMutation.mutateAsync({ id: applicationInfo._id, tutorData });
  } else {
    // new application, do POST
    await createMutation.mutateAsync(tutorData);
  }
    // await mutateAsync(tutorData);
  };

  if (loadingApplication) {
    return <Loading></Loading>;
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow border border-gray-300 rounded my-24">
      <h2 className="text-2xl font-bold mb-4">Become a Tutor</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            placeholder="Your full name"
            {...register("name", { required: "Name is required" })}
            className="input input-bordered w-full"
            disabled={!isEditable}
          />
          {errors.name && (
            <p className="text-red-500 text-sm">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            placeholder="you@example.com"
            {...register("email", { required: "Email is required" })}
            className="input input-bordered w-full"
            type="email"
            readOnly
            disabled={!isEditable}
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email.message}</p>
          )}
        </div>

        {/* Bio */}
        <div>
          <label className="block mb-1 font-medium">Bio</label>
          <textarea
            placeholder="Tell us about yourself"
            {...register("bio", { required: "Bio is required" })}
            className="textarea textarea-bordered w-full"
            disabled={!isEditable}
          />
          {errors.bio && (
            <p className="text-red-500 text-sm">{errors.bio.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-1 font-medium">Phone</label>
          <input
            placeholder="e.g., +880123456789"
            {...register("phone", { required: "Phone is required" })}
            className="input input-bordered w-full"
            disabled={!isEditable}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone.message}</p>
          )}
        </div>

        {/* Address / Location */}
        <div>
          <label className="block mb-1 font-medium">Address / Location</label>
          <input
            placeholder="City, Country"
            {...register("address", { required: "Address is required" })}
            className="input input-bordered w-full"
            disabled={!isEditable}
          />
          {errors.address && (
            <p className="text-red-500 text-sm">{errors.address.message}</p>
          )}
        </div>

        {/* Years of Experience */}
        <div>
          <label className="block mb-1 font-medium">Years of Experience</label>
          <input
            placeholder="e.g., 3"
            type="number"
            min="0"
            {...register("experience", { required: "Experience is required" })}
            className="input input-bordered w-full"
            disabled={!isEditable}
          />
          {errors.experience && (
            <p className="text-red-500 text-sm">{errors.experience.message}</p>
          )}
        </div>

        {/* Expertise */}
        <div>
          <label className="block mb-1 font-medium">
            Expertise (comma separated)
          </label>
          <input
            placeholder="e.g., React, Node.js, MongoDB"
            {...register("expertise", { required: "Expertise is required" })}
            className="input input-bordered w-full"
            disabled={!isEditable}
          />
          {errors.expertise && (
            <p className="text-red-500 text-sm">{errors.expertise.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={ disableForm}
          className={`btn w-full bg-gradient-to-bl from-violet-500 to-fuchsia-500 text-white font-semibold ${
            disableForm ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {applicationInfo?.status === "pending"
            ? "Application Pending"
            : applicationInfo?.status === "approved"
            ? "Already Approved"
            : applicationInfo?.status === "rejected"
            ? "Application Rejected!, please edit and submit again"
            : "Submit Application"}
        </button>
      </form>
    </div>
  );
};

export default BeATutor;
