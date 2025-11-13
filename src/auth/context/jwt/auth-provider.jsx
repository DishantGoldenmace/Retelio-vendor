import { setup } from 'src/utils/axios';



import { LoadingScreen } from 'src/components/loading-screen';
import useCheckIsAuthorized from 'src/http/useGetAuhtorizedUser';



export function AuthProvider({ children }) {
  setup();

  const { isLoading } = useCheckIsAuthorized();

  if (isLoading) return <LoadingScreen />;
  return children;
}
