import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { setSession } from "src/auth/context/jwt";
import { useAppDispatch } from "src/store/reduxHook";
import { setIsAuthorized } from "src/store/userSlice/userSlice";
import { AUTH_ENDPOINTS } from "src/utils/apiEndPoints/authEndpoints";


import axiosInstance from "src/utils/axios";

async function  login(input) {
  return axiosInstance.post(AUTH_ENDPOINTS.login, input);
}
const useLoginMutation = () => {

  const navigate = useNavigate();
    const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: login,

    onSuccess: async (res, input) => {
       navigate("/dashboard", { replace: true });
      const  accessToken  = res.data.data;
      dispatch(setIsAuthorized(true));
      setSession(accessToken);
      toast.success((res.data.message));
    },
    onError: (res) => {
      toast.error(res.response.data.message);
    },
  });
};

export default useLoginMutation;
