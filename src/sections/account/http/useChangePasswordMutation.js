import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { AUTH_ENDPOINTS } from "src/utils/apiEndPoints/authEndpoints";
import axiosInstance from "src/utils/axios";

async function  changePassword(input) {
  return axiosInstance.put(`${AUTH_ENDPOINTS.changePassword}`, input);
}
const useChangePasswordMutation = () => {
  return useMutation({
    mutationFn: changePassword,

    onSuccess: async (res, input) => {
      toast.success((res.data.message));
    },
    onError: (res) => {
      toast.error(res.response.data.errors);
    },
  });
};

export default useChangePasswordMutation;
