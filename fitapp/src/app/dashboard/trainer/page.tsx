import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function TrainerDashboard() {
  const session = await auth();
  if (!session || session.user.role !== "TRAINER") redirect("/login");

  const trainer = await prisma.trainer.findUnique({
    where: { userId: session.user.id },
    include: {
      students: true,
      gyms: true,
      reviews: true,
    },
  });

  const totalStudents = trainer?.students.length ?? 0;
  const totalGyms = trainer?.gyms.length ?? 0;
  const avgRating =
    trainer?.reviews.length
      ? (trainer.reviews.reduce((sum, r) => sum + r.rating, 0) / trainer.reviews.length).toFixed(1)
      : "—";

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
            Hola, <span className="text-blue-500">{session.user.name}</span>
          </h2>
          <p className="text-gray-400">Tu panel de entrenador</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          <StatCard label="Alumnos" value={totalStudents} icon="🔥" color="blue" />
          <StatCard label="Gimnasios afiliados" value={totalGyms} icon="🏋️" color="orange" />
          <StatCard label="Calificación promedio" value={avgRating} icon="⭐" color="yellow" />
        </div>

        <h3 className="text-xl font-bold mb-4">Mi espacio</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          <ActionCard href="/dashboard/trainer/students" icon="👥" title="Mis alumnos" desc="Ve y gestiona tus alumnos" color="blue" />
          <ActionCard href="/dashboard/trainer/chat" icon="💬" title="Chat" desc="Mensajes con tus alumnos" color="blue" />
          <ActionCard href="/dashboard/trainer/schedule" icon="📅" title="Agenda" desc="Gestiona horarios de clases" color="blue" />
          <ActionCard href="/dashboard/trainer/posts" icon="📸" title="Posts y Reels" desc="Publica tu contenido" color="blue" />
          <ActionCard href="/dashboard/trainer/gym" icon="🏋️" title="Mi gimnasio" desc="Solicita afiliación a un gimnasio" color="blue" />
          <ActionCard href="/dashboard/trainer/profile" icon="💪" title="Mi perfil" desc="Edita tu perfil profesional" color="blue" />
        </div>

        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-2">Próximamente</h3>
          <div className="flex flex-wrap gap-2">
            {["Asistente de IA", "Certificados digitales", "Video banner de perfil", "Tienda de productos"].map((f) => (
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

function StatCard({ label, value, icon, color }: { label: string; value: string | number; icon: string; color: string }) {
  const colors: Record<string, string> = {
    orange: "border-orange-500/30 text-orange-500",
    blue: "border-blue-500/30 text-blue-500",
    yellow: "border-yellow-500/30 text-yellow-500",
  };
  return (
    <div className={`bg-zinc-900 border ${colors[color]} rounded-2xl p-5`}>
      <div className="text-3xl mb-2">{icon}</div>
      <div className={`text-2xl font-bold ${colors[color].split(" ")[1]}`}>{value}</div>
      <div className="text-gray-400 text-sm mt-1">{label}</div>
    </div>
  );
}

function ActionCard({ href, icon, title, desc, color }: { href: string; icon: string; title: string; desc: string; color: string }) {
  const hover: Record<string, string> = {
    blue: "hover:border-blue-500/50",
    orange: "hover:border-orange-500/50",
  };
  const text: Record<string, string> = {
    blue: "group-hover:text-blue-500",
    orange: "group-hover:text-orange-500",
  };
  return (
    <Link href={href} className={`bg-zinc-900 border border-white/10 ${hover[color]} rounded-2xl p-5 transition-all group`}>
      <div className="text-3xl mb-3">{icon}</div>
      <div className={`font-bold ${text[color]} transition-colors`}>{title}</div>
      <div className="text-gray-400 text-sm mt-1">{desc}</div>
    </Link>
  );
}
