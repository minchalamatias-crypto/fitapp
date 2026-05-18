import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function StudentDashboard() {
  const session = await auth();
  if (!session || session.user.role !== "STUDENT") redirect("/login");

  const student = await prisma.student.findUnique({
    where: { userId: session.user.id },
    include: {
      memberships: true,
      trainers: true,
      progress: { orderBy: { createdAt: "desc" }, take: 1 },
    },
  });

  const hasGym = (student?.memberships.length ?? 0) > 0;
  const hasTrainer = (student?.trainers.length ?? 0) > 0;
  const lastWeight = student?.progress[0]?.weight;

  return (
    <div className="min-h-screen bg-black text-white">
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-black">
          FIT<span className="text-orange-500">APP</span>
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">{session.user.name}</span>
          <Link href="/api/auth/signout" className="text-sm text-red-400 hover:text-red-300">
            Salir
          </Link>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold mb-1">
            Hola, <span className="text-green-500">{session.user.name}</span>
          </h2>
          <p className="text-gray-400">Tu camino fitness empieza aquí</p>
        </div>

        {/* Setup inicial si no tiene datos */}
        {!student?.goal && (
          <div className="bg-gradient-to-r from-orange-500/20 to-green-500/20 border border-orange-500/30 rounded-2xl p-6 mb-8">
            <h3 className="font-bold text-lg mb-2">Completa tu perfil</h3>
            <p className="text-gray-300 mb-4 text-sm">
              Tómate una foto y cuéntanos tus objetivos para que la IA te cree un plan personalizado.
            </p>
            <Link
              href="/dashboard/student/setup"
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded-full text-sm transition-all"
            >
              Comenzar análisis corporal →
            </Link>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <StatCard label="Gimnasio" value={hasGym ? "Activo" : "Sin gym"} icon="🏋️" color={hasGym ? "green" : "gray"} />
          <StatCard label="Entrenador" value={hasTrainer ? "Asignado" : "Sin asignar"} icon="💪" color={hasTrainer ? "green" : "gray"} />
          <StatCard label="Peso actual" value={lastWeight ? `${lastWeight} kg` : "—"} icon="⚖️" color="blue" />
          <StatCard label="Objetivo" value={student?.goal ?? "—"} icon="🎯" color="orange" />
        </div>

        {/* Acciones */}
        <h3 className="text-xl font-bold mb-4">Tu espacio</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          <ActionCard href="/dashboard/student/feed" icon="🏠" title="Feed" desc="Ve posts de la comunidad fitness" />
          <ActionCard href="/dashboard/student/progress" icon="📈" title="Mi progreso" desc="Registra tus avances" />
          <ActionCard href="/dashboard/student/routine" icon="🏃" title="Mi rutina" desc="Ejercicios y dieta personalizada" />
          <ActionCard href="/dashboard/student/gyms" icon="🏋️" title="Buscar gimnasio" desc="Encuentra el gym de tu zona" />
          <ActionCard href="/dashboard/student/chat" icon="💬" title="Chat" desc="Habla con tu entrenador" />
          <ActionCard href="/dashboard/student/profile" icon="👤" title="Mi perfil" desc="Edita tu perfil y objetivos" />
        </div>

        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-2">Próximamente</h3>
          <div className="flex flex-wrap gap-2">
            {["Análisis corporal con IA", "Asistente IA de rutinas", "Tienda fitness", "Horarios del gym"].map((f) => (
              <span key={f} className="bg-zinc-800 text-gray-400 text-sm px-3 py-1 rounded-full">
                🔜 {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }: { label: string; value: string; icon: string; color: string }) {
  const colors: Record<string, string> = {
    orange: "border-orange-500/30 text-orange-500",
    blue: "border-blue-500/30 text-blue-500",
    green: "border-green-500/30 text-green-500",
    gray: "border-white/10 text-gray-500",
  };
  return (
    <div className={`bg-zinc-900 border ${colors[color]} rounded-2xl p-5`}>
      <div className="text-3xl mb-2">{icon}</div>
      <div className={`text-lg font-bold ${colors[color].split(" ")[1]}`}>{value}</div>
      <div className="text-gray-400 text-sm mt-1">{label}</div>
    </div>
  );
}

function ActionCard({ href, icon, title, desc }: { href: string; icon: string; title: string; desc: string }) {
  return (
    <Link href={href} className="bg-zinc-900 border border-white/10 hover:border-green-500/50 rounded-2xl p-5 transition-all group">
      <div className="text-3xl mb-3">{icon}</div>
      <div className="font-bold group-hover:text-green-500 transition-colors">{title}</div>
      <div className="text-gray-400 text-sm mt-1">{desc}</div>
    </Link>
  );
}
