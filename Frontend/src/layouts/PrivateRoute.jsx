import React, { useEffect, useState } from "react";
import Api from "../../Api";
import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {
  const [isAuth, setAuth] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await Api.get("/user/checkAuth");

        console.log("Auth response:", res.data);

        if (res.data.success === true) {
          setAuth(true);
        } else {
          setAuth(false);
        }
      } catch (error) {
        setAuth(false);
      }
    };

    checkAuth();
  }, []);

  if (isAuth === null) {
    return <h3>Checking authentication...</h3>;
  }

  return isAuth ? children : <Navigate to="/login" replace />;
}

export default PrivateRoute;
