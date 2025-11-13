import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { VENDOR_ENDPOINTS } from "src/utils/apiEndPoints/authEndpoints";
import axiosInstance from "src/utils/axios";

async function updateProfile(input) {
  return axiosInstance.put(`${VENDOR_ENDPOINTS.updateProfile}`, input, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

const useUpdateProfileMutation = () => {
  return useMutation({
    mutationFn: updateProfile,

    onSuccess: async (res) => {
      toast.success(res.data.message || "Profile updated successfully!");
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || "Something went wrong!");
    },
  });
};

export default useUpdateProfileMutation;
