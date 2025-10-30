"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState("");

  useEffect(() => {
    const loggedUser = sessionStorage.getItem("loggedInUser");
    if (!loggedUser) {
      router.push("/");
    } else {
      setUser(loggedUser);
    }
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem("loggedInUser");
    router.push("/");
  };

  return (
    <div className="container">
      <h2>Welcome to Your Dashboard</h2>
      <p>Hello, {user}!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
