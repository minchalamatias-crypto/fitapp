import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <h1 className="text-4xl font-black text-center mb-2">
          VY<span className="text-orange-500">TAL</span>
        </h1>
        <p className="text-center text-gray-400 mb-10">Crea tu cuenta gratis</p>
        <h2 className="text-2xl font-bold text-center mb-8">¿Quién eres?</h2>

        <div className="space-y-4">
          <Link
            href="/register/gym"
            className="block w-full bg-zinc-900 border border-white/10 hover:border-orange-500 hover:bg-orange-500/10 rounded-2xl p-6 transition-all"
          >
            <p className="text-4xl mb-2">🏋️</p>
            <p className="font-bold text-lg text-orange-500">Gimnasio</p>
            <p className="text-gray-400 text-sm">Gestiona tu gimnasio, alumnos y horarios</p>
          </Link>

          <Link
            href="/register/trainer"
            className="block w-full bg-zinc-900 border border-white/10 hover:border-blue-500 hover:bg-blue-500/10 rounded-2xl p-6 transition-all"
          >
            <p className="text-4xl mb-2">💪</p>
            <p className="font-bold text-lg text-blue-500">Entrenador/a</p>
            <p className="text-gray-400 text-sm">Conecta con alumnos y haz crecer tu negocio</p>
          </Link>

          <Link
            href="/register/student"
            className="block w-full bg-zinc-900 border border-white/10 hover:border-green-500 hover:bg-green-500/10 rounded-2xl p-6 transition-all"
          >
            <p className="text-4xl mb-2">🔥</p>
            <p className="font-bold text-lg text-green-500">Alumno/a</p>
            <p className="text-gray-400 text-sm">Encuentra tu gym y transforma tu cuerpo</p>
          </Link>
        </div>

        <p className="text-center mt-8 text-gray-400">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-orange-500 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
