import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

const roleConfig = {
  gym:     { label: "Gimnasio",    color: "text-orange-500", nameLabel: "Nombre del gimnasio", namePlaceholder: "FitZone Gym",   dbRole: "GYM"     },
  trainer: { label: "Entrenador/a",color: "text-blue-500",   nameLabel: "Nombre completo",      namePlaceholder: "Juan García",   dbRole: "TRAINER" },
  student: { label: "Alumno/a",    color: "text-green-500",  nameLabel: "Nombre completo",      namePlaceholder: "María López",   dbRole: "STUDENT" },
};

export default async function RegisterFormPage({
  params,
  searchParams,
}: {
  params: Promise<{ role: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { role } = await params;
  const { error } = await searchParams;
  const config = roleConfig[role as keyof typeof roleConfig];

  if (!config) redirect("/register");

  async function register(formData: FormData) {
    "use server";
    const name     = formData.get("name")     as string;
    const email    = formData.get("email")    as string;
    const password = formData.get("password") as string;
    const dbRole   = formData.get("dbRole")   as string;

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) redirect(`/register/${role}?error=El+email+ya+está+registrado`);

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashed, role: dbRole },
    });

    if (dbRole === "GYM")     await prisma.gym.create({ data: { userId: user.id, gymName: name } });
    if (dbRole === "TRAINER") await prisma.trainer.create({ data: { userId: user.id } });
    if (dbRole === "STUDENT") await prisma.student.create({ data: { userId: user.id } });

    redirect("/login?registered=true");
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-black text-center mb-8">
          VY<span className="text-orange-500">TAL</span>
        </h1>

        <Link href="/register" className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors w-fit">
          ← Volver
        </Link>

        <h2 className="text-2xl font-bold mb-8">
          Regístrate como <span className={config.color}>{config.label}</span>
        </h2>

        <form action={register} className="space-y-4">
          <input type="hidden" name="dbRole" value={config.dbRole} />

          <div>
            <label className="block text-sm text-gray-400 mb-2">{config.nameLabel}</label>
            <input
              type="text"
              name="name"
              required
              placeholder={config.namePlaceholder}
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Email</label>
            <input
              type="email"
              name="email"
              required
              placeholder="tu@email.com"
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">Contraseña</label>
            <input
              type="password"
              name="password"
              required
              minLength={6}
              placeholder="Mínimo 6 caracteres"
              className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors"
            />
          </div>

          {error && (
            <p className="text-red-400 text-sm bg-red-500/10 rounded-xl px-4 py-3">
              {decodeURIComponent(error)}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl text-lg transition-all mt-2"
          >
            Crear cuenta
          </button>
        </form>

        <p className="text-center mt-6 text-gray-400">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-orange-500 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
