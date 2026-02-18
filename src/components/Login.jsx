import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      alert("Error al iniciar sesión");
    }
  };

  return (
    <div className="flex justify-center items-center py-16">
      <form
        onSubmit={handleLogin}
        className="bg-zinc-900 p-8 rounded-2xl shadow-2xl w-80 border border-zinc-800"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-amber-400">
          Panel Admin
        </h2>

        <input
          type="email"
          placeholder="Correo"
          className="w-full p-3 mb-4 bg-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="w-full p-3 mb-6 bg-zinc-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-amber-500 hover:bg-amber-600 transition py-3 rounded-lg font-semibold text-black"
        >
          Ingresar
        </button>
      </form>
    </div>
  );
}
