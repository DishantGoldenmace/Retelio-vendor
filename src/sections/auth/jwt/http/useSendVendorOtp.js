import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { AUTH_ENDPOINTS } from "src/utils/apiEndPoints/authEndpoints";


import axiosInstance from "src/utils/axios";

async function  sendOtp(input) {
  return axiosInstance.post(`${AUTH_ENDPOINTS.SendOtp}/${input.id}/${input.method}`);
}
const useSendVendorOtp = () => {

  const navigate = useNavigate();
  return useMutation({
    mutationFn: sendOtp,

    onSuccess: async (res, input) => {
      toast.success((res.data.message));
    },
    onError: (res) => {
      toast.error(res.response.data.errors);
    },
  });
};

export default useSendVendorOtp;
