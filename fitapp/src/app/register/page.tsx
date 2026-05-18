"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const roles = [
  {
    id: "GYM",
    emoji: "🏋️",
    title: "Gimnasio",
    desc: "Gestiona tu gimnasio, alumnos, horarios y más",
    color: "border-orange-500 bg-orange-500/10",
    hover: "hover:border-orange-500 hover:bg-orange-500/10",
  },
  {
    id: "TRAINER",
    emoji: "💪",
    title: "Entrenador/a",
    desc: "Conecta con alumnos y haz crecer tu negocio",
    color: "border-blue-500 bg-blue-500/10",
    hover: "hover:border-blue-500 hover:bg-blue-500/10",
  },
  {
    id: "STUDENT",
    emoji: "🔥",
    title: "Alumno/a",
    desc: "Encuentra tu gimnasio, entrenador y transforma tu cuerpo",
    color: "border-green-500 bg-green-500/10",
    hover: "hover:border-green-500 hover:bg-green-500/10",
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, role: selectedRole }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error);
      setLoading(false);
      return;
    }

    router.push("/login?registered=true");
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <h1 className="text-4xl font-black text-center mb-2">
          FIT<span className="text-orange-500">APP</span>
        </h1>
        <p className="text-center text-gray-400 mb-10">Crea tu cuenta gratis</p>

        {step === 1 ? (
          <>
            <h2 className="text-2xl font-bold text-center mb-8">¿Quién eres?</h2>
            <div className="space-y-4">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => {
                    setSelectedRole(role.id);
                    setStep(2);
                  }}
                  className={`w-full text-left border rounded-2xl p-6 transition-all ${role.hover} border-white/10`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{role.emoji}</span>
                    <div>
                      <p className="font-bold text-lg">{role.title}</p>
                      <p className="text-gray-400 text-sm">{role.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <p className="text-center mt-8 text-gray-400">
              ¿Ya tienes cuenta?{" "}
              <Link href="/login" className="text-orange-500 hover:underline">
                Inicia sesión
              </Link>
            </p>
          </>
        ) : (
          <>
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
            >
              ← Volver
            </button>
            <h2 className="text-2xl font-bold mb-8">
              Crea tu cuenta como{" "}
              <span className="text-orange-500">
                {roles.find((r) => r.id === selectedRole)?.title}
              </span>
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  {selectedRole === "GYM" ? "Nombre del gimnasio" : "Nombre completo"}
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder={selectedRole === "GYM" ? "FitZone Gym" : "Juan García"}
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder="tu@email.com"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Contraseña</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder="Mínimo 6 caracteres"
                />
              </div>
              {error && (
                <p className="text-red-500 text-sm bg-red-500/10 rounded-xl px-4 py-3">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white font-bold py-4 rounded-xl text-lg transition-all mt-4"
              >
                {loading ? "Creando cuenta..." : "Crear cuenta"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
