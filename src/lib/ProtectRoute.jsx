
import { Navigate, useNavigate } from "react-router";
import { useGetUserQuery } from "../redux/features/auth/authApi";
import { useEffect } from "react";


const ProtectRoute = ({children}) => {
    const {data, isLoading} = useGetUserQuery({})
    const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && data?.user) {
      navigate("/"); // je page e niye jete chao
    }
  }, [isLoading, data, navigate]);

  if (isLoading) return <div>Loading...</div>;
  if (!data?.user) return <Navigate to="/log-in" replace />;

  return <div>{children}</div>;
};

export default ProtectRoute;