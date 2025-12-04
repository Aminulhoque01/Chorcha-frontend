import Login from "@/components/Pages/Auth/Login/Login";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | JOb posting website",
  description: "This is the login page for our application",
  keywords: ["login", "page", "example"],
};

const LoginPage = () => {
  return <Login />;
};

export default LoginPage;
