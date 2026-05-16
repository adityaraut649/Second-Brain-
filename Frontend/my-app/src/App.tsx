import { useEffect, useState } from "react";
import {Signup} from "./Page/SignUp";
import { Signin } from "./Page/SignIn";
import Dashbord from "./Page/Dashbord";

type Page = "signin" | "signup" | "dashboard";

export default function App() {

  const [page, setPage] = useState<Page>("signin");

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      setPage("dashboard");
    }

  }, []);

  if (page === "signup") {
    return (
      <Signup onSwitch={() => setPage("signin")} />
    );
  }

  if (page === "dashboard") {
    return (
      <Dashbord />
    );
  }

  return (
    <Signin
      onSwitch={() => setPage("signup")}
      onLogin={() => setPage("dashboard")}
    />
  );
}