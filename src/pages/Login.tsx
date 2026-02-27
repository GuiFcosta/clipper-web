import React, { useState } from "react";
import { login } from "../services/authService";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await login({ email, password });
      if (response.isSuccess) {
        setMessage("Login successful!");
        console.log("Token:", response.token);
      } else {
        setMessage("Error: " + response.message);
      }
    } catch (error) {
      setMessage("An error occurred during login.");
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h2 className="text-2xl font-bold mb-4">Clipper - Login</h2>
      <form
        className="bg-red-500 p-6 rounded shadow-md"
        onSubmit={handleSubmit}
      >
        <input
          className="bg-white text-black p-2 rounded w-full mb-4"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />
        <input
          className="bg-white text-black p-2 rounded w-full mb-4"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <button 
            type="submit" 
            className="bg-blue-500 text-white p-2 rounded w-full">
                Entrar
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default LoginPage;
