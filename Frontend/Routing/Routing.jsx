import { lazy } from "react";

const SignUp = lazy(() => import("../src/Pages/signUp"));
const LoginPage = lazy(() => import("../src/Pages/LoginPage"));
const Dashboard =lazy(()=>import("../src/Pages/Dashboard"))

const routing = [
  {
    path: "/",
    element: <SignUp />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },{
    path:"/dashboard",
    element: <Dashboard/>,
    private:true
  }
];

export default routing;
