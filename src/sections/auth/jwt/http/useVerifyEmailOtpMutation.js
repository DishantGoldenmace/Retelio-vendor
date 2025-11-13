import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { useAppDispatch } from "src/store/reduxHook";
import { setTemproryToken } from "src/store/userSlice/userSlice";
import { AUTH_ENDPOINTS } from "src/utils/apiEndPoints/authEndpoints";

// weha ve to change this file name to useSendOtpMailForgotPassword


import axiosInstance from "src/utils/axios";

async function  verifyOtp(input) {
  return axiosInstance.post(`${AUTH_ENDPOINTS.verifyForgotPasswordOtp}/${input.token}` , {otp : input.otp}); 
}
const useVerifyEmailOtpMutation = () => {


  const dispatch = useAppDispatch()
  const navigate = useNavigate();
  return useMutation({
    mutationFn: verifyOtp,

    onSuccess: async (res, input) => {
      dispatch(setTemproryToken(res.data.data))
      toast.success((res.data.message));
    },
    onError: (res) => {
      toast.error(res.response.data.errors);
    },
  });
};

export default useVerifyEmailOtpMutation;
