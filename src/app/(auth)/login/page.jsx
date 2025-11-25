"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";
import axios from "axios";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("/api/auth/login", { email, password });
      const data = res.data;

      // redirect berdasarkan role
      if (data.user.role.name === "Owner") {
        router.push("/owner/dashboard");
      } else {
        router.push("/operasional/dashboard");
      }
    } catch (err) {
      // tangani error dari server
      if (err.response) {
        setError(err.response.data?.error || "Email atau password salah");
      } else {
        setError("Terjadi kesalahan, coba lagi");
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-xl p-8">
        <h1 className="text-2xl font-semibold mb-4 text-center">Login</h1>
        {error && <div className="text-red-600 mb-3 text-center">{error}</div>}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 font-medium">Email</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm mb-1 font-medium">Password</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full py-2 text-lg">
            Login
          </Button>
        </form>

        <div className="flex justify-end mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/register")}
          >
            Register
          </Button>
        </div>
      </div>
    </div>
  );
}
