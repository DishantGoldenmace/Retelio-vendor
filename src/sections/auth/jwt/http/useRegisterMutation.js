import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";
import { AUTH_ENDPOINTS } from "src/utils/apiEndPoints/authEndpoints";


import axiosInstance from "src/utils/axios";

async function  register(input) {
  return axiosInstance.post(AUTH_ENDPOINTS.CreateAccount, input);
}
const useRegisterMutation = () => {

  const navigate = useNavigate();
//   const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: register,

    onSuccess: async (res, input) => {
      toast.success((res.data.message));
    //   dispatch(forgotPasswordUserId({ userId: res.data.id }));
      // navigate("/jwt/mail-confirmation");
    },
    onError: (res) => {
      toast.error(res.response.data.message);
    },
  });
};

export default useRegisterMutation;
