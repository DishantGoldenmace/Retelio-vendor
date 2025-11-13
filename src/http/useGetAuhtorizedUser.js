import { useQuery } from '@tanstack/react-query';

import axiosInstance from 'src/utils/axios';


import { updateUser, setIsAuthorized } from 'src/store/userSlice/userSlice';
import { AUTH_ENDPOINTS } from 'src/utils/apiEndPoints/authEndpoints';
import { useAppDispatch } from 'src/store/reduxHook';
import { useNavigate } from 'react-router';

async function getUser() {
  const { data } = await axiosInstance.get(AUTH_ENDPOINTS.dashboard);
  return data;
}

const useCheckIsAuthorized = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const fetchUser = async () => {
    try {
      const res = await getUser();

      dispatch(updateUser(res.data));
      dispatch(setIsAuthorized(true));
      return res;

    } catch (error) {
      dispatch(setIsAuthorized(false));
    //   navigate("/jwt/sign-in", { replace: true });
      return error;
    }
  };
  return useQuery({
    queryKey: [AUTH_ENDPOINTS.dashboard],
    queryFn: fetchUser,
    enabled: true,
  });
};

export default useCheckIsAuthorized;
