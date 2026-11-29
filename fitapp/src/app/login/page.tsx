import { redirect } from "next/navigation";
import Link from "next/link";
import { signIn } from "@/lib/auth";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ registered?: string; error?: string }>;
}) {
  const { registered, error } = await searchParams;

  async function login(formData: FormData) {
    "use server";
    const email    = formData.get("email")    as string;
    const password = formData.get("password") as string;

    try {
      await signIn("credentials", { email, password, redirectTo: "/dashboard" });
    } catch (e) {
      const err = e as { message?: string; digest?: string };
      if (err?.digest?.startsWith("NEXT_REDIRECT")) throw e;
      redirect("/login?error=Email+o+contrase%C3%B1a+incorrectos");
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-black text-center mb-2">
          VY<span className="text-orange-500">TAL</span>
        </h1>
        <p className="text-center text-gray-400 mb-10">Bienvenido de vuelta</p>

        {registered && (
          <div className="bg-green-500/10 border border-green-500/30 text-green-400 rounded-xl px-4 py-3 mb-6 text-sm text-center">
            Cuenta creada. Inicia sesión para continuar.
          </div>
        )}

        <form action={login} className="space-y-4">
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
              placeholder="Tu contraseña"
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
            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl text-lg transition-all"
          >
            Iniciar sesión
          </button>
        </form>

        <p className="text-center mt-8 text-gray-400">
          ¿No tienes cuenta?{" "}
          <Link href="/register" className="text-orange-500 hover:underline">
            Regístrate gratis
          </Link>
        </p>
      </div>
    </div>
  );
}
