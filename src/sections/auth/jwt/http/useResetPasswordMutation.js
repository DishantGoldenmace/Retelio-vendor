import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { useAppDispatch, useAppSelector } from "src/store/reduxHook";
import { setTemproryToken } from "src/store/userSlice/userSlice";
import { AUTH_ENDPOINTS } from "src/utils/apiEndPoints/authEndpoints";

// weha ve to change this file name to useSendOtpMailForgotPassword


import axiosInstance from "src/utils/axios";


const useResetPasswordMutation = () => {
const dispatch = useAppDispatch()
const token = useAppSelector((state) => state.user.temproryToken)
const navigate = useNavigate();
async function  resetPassword(input) {
  return axiosInstance.post(`${AUTH_ENDPOINTS.resetPassword}/${token}` , input); 
}

  return useMutation({
    mutationFn: resetPassword,

    onSuccess: async (res, input) => {
      dispatch(setTemproryToken(null))
      toast.success((res.data.message));
    },
    onError: (res) => {
      toast.error(res.response.data.errors);
    },
  });
};

export default useResetPasswordMutation;
