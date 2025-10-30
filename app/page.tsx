"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = useState<string>("");
  const [pass, setPass] = useState<string>("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("username");
      const storedPass = localStorage.getItem("password");

      if (user === storedUser && pass === storedPass) {
        sessionStorage.setItem("loggedInUser", user);
        alert("Login successful!");
        router.push("/dashboard");
      } else {
        alert("Invalid username or password.");
      }
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>
        Don’t have an account?{" "}
        <a href="/register" style={{ color: "#2980b9" }}>
          Register here
        </a>
      </p>
    </div>
  );
}
