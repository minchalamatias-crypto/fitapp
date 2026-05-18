import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-600/20 to-black" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-6xl font-black tracking-tight mb-4">
            FIT<span className="text-orange-500">APP</span>
          </h1>
          <p className="text-2xl text-gray-300 mb-4 font-light">
            El Instagram del fitness
          </p>
          <p className="text-gray-400 max-w-xl mx-auto mb-10 text-lg">
            Conecta con gimnasios, entrenadores y comparte tu progreso con la comunidad fitness más grande.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-full text-lg transition-all transform hover:scale-105"
            >
              Comenzar gratis
            </Link>
            <Link
              href="/login"
              className="border border-white/30 hover:border-white text-white font-bold py-4 px-10 rounded-full text-lg transition-all"
            >
              Iniciar sesión
            </Link>
          </div>
        </div>
      </section>

      {/* Tipos de usuario */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            Para todos en el mundo <span className="text-orange-500">fitness</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <UserCard
              emoji="🏋️"
              title="Gimnasios"
              color="orange"
              features={[
                "Gestión de alumnos y pagos",
                "Horarios y empleados",
                "Vista interior del gimnasio",
                "Publicidad en la app",
                "Perfil verificado",
              ]}
            />
            <UserCard
              emoji="💪"
              title="Entrenadores"
              color="blue"
              features={[
                "Perfil profesional",
                "Chat con tus alumnos",
                "Muestra tus certificados",
                "Asistente de IA",
                "Agenda de horarios",
              ]}
            />
            <UserCard
              emoji="🔥"
              title="Alumnos"
              color="green"
              features={[
                "Análisis corporal con IA",
                "Rutinas y dietas personalizadas",
                "Seguimiento de progreso",
                "Encuentra tu gimnasio ideal",
                "Feed y comunidad fitness",
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-bold mb-6">
          ¿Listo para transformar tu vida?
        </h2>
        <Link
          href="/register"
          className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-12 rounded-full text-xl transition-all transform hover:scale-105"
        >
          Únete ahora — Es gratis
        </Link>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        <p>© 2024 FitApp. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}

function UserCard({
  emoji,
  title,
  color,
  features,
}: {
  emoji: string;
  title: string;
  color: "orange" | "blue" | "green";
  features: string[];
}) {
  const colors = {
    orange: "border-orange-500/30 hover:border-orange-500",
    blue: "border-blue-500/30 hover:border-blue-500",
    green: "border-green-500/30 hover:border-green-500",
  };
  const accent = {
    orange: "text-orange-500",
    blue: "text-blue-500",
    green: "text-green-500",
  };

  return (
    <div className={`bg-zinc-900 border ${colors[color]} rounded-2xl p-8 transition-all`}>
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className={`text-2xl font-bold mb-6 ${accent[color]}`}>{title}</h3>
      <ul className="space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-gray-300">
            <span className={`mt-1 ${accent[color]}`}>✓</span>
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
