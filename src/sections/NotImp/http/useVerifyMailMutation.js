import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useNavigate } from "react-router-dom";
import { AUTH_ENDPOINTS } from "src/utils/apiEndPoints/authEndpoints";


import axiosInstance from "src/utils/axios";

async function  verifyMail(input) {

  

  if(input.method === "phone"){
    return axiosInstance.put(`${AUTH_ENDPOINTS.Verification}/${input.id}/${input.method}`,input,);
  }  return axiosInstance.put(`${AUTH_ENDPOINTS.Verification}/${input}`,);
         
  
}
const useVerifyMailMutation = () => {



  const navigate = useNavigate();
//   const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: verifyMail,

    onSuccess: async (res, input) => {
      // toast.success((res.data.message));
    },
    onError: (res) => {
      toast.error(res.response.data.message);
    },
  });
};

export default useVerifyMailMutation;
