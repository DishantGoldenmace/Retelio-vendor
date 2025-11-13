import { useQuery } from '@tanstack/react-query';
import { VENDOR_ENDPOINTS } from 'src/utils/apiEndPoints/authEndpoints';
import axiosInstance from 'src/utils/axios';

async function fetchData() {
  const { data } = await axiosInstance.get(
    `${VENDOR_ENDPOINTS.getProfile}`
  );
  return data.data;
}

export const useGetProfileData = () => {
  return useQuery({
    queryKey: [VENDOR_ENDPOINTS.getProfile],
    queryFn:  fetchData,
  });
};
