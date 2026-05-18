import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function GymDashboard() {
  const session = await auth();
  if (!session || session.user.role !== "GYM") redirect("/login");

  const gym = await prisma.gym.findUnique({
    where: { userId: session.user.id },
    include: {
      members: true,
      trainers: true,
      employees: true,
      payments: true,
    },
  });

  const totalMembers = gym?.members.length ?? 0;
  const totalTrainers = gym?.trainers.length ?? 0;
  const pendingPayments = gym?.payments.filter((p) => p.status === "pending").length ?? 0;
  const totalRevenue = gym?.payments.filter((p) => p.status === "paid").reduce((sum, p) => sum + p.amount, 0) ?? 0;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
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
        {/* Bienvenida */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold mb-1">
            Bienvenido, <span className="text-orange-500">{session.user.name}</span>
          </h2>
          <p className="text-gray-400">Panel de administración de tu gimnasio</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <StatCard label="Alumnos" value={totalMembers} icon="👥" color="orange" />
          <StatCard label="Entrenadores" value={totalTrainers} icon="💪" color="blue" />
          <StatCard label="Pagos pendientes" value={pendingPayments} icon="⏳" color="yellow" />
          <StatCard label="Ingresos totales" value={`$${totalRevenue}`} icon="💰" color="green" />
        </div>

        {/* Acciones rápidas */}
        <h3 className="text-xl font-bold mb-4">Acciones rápidas</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          <ActionCard href="/dashboard/gym/members" icon="👥" title="Ver alumnos" desc="Gestiona tus miembros activos" />
          <ActionCard href="/dashboard/gym/schedule" icon="📅" title="Horarios" desc="Gestiona los horarios del gimnasio" />
          <ActionCard href="/dashboard/gym/payments" icon="💳" title="Pagos" desc="Revisa pagos y membresías" />
          <ActionCard href="/dashboard/gym/trainers" icon="💪" title="Entrenadores" desc="Gestiona tu equipo de entrenadores" />
          <ActionCard href="/dashboard/gym/posts" icon="📸" title="Posts y Reels" desc="Publica contenido en tu perfil" />
          <ActionCard href="/dashboard/gym/profile" icon="🏋️" title="Mi perfil" desc="Edita el perfil de tu gimnasio" />
        </div>

        {/* Próximamente */}
        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-2">Próximamente</h3>
          <div className="flex flex-wrap gap-2">
            {["Vista 3D del gimnasio", "Anuncios pagados", "Reportes avanzados", "App móvil"].map((f) => (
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
    green: "border-green-500/30 text-green-500",
  };
  return (
    <div className={`bg-zinc-900 border ${colors[color]} rounded-2xl p-5`}>
      <div className="text-3xl mb-2">{icon}</div>
      <div className={`text-2xl font-bold ${colors[color].split(" ")[1]}`}>{value}</div>
      <div className="text-gray-400 text-sm mt-1">{label}</div>
    </div>
  );
}

function ActionCard({ href, icon, title, desc }: { href: string; icon: string; title: string; desc: string }) {
  return (
    <Link
      href={href}
      className="bg-zinc-900 border border-white/10 hover:border-orange-500/50 rounded-2xl p-5 transition-all group"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <div className="font-bold group-hover:text-orange-500 transition-colors">{title}</div>
      <div className="text-gray-400 text-sm mt-1">{desc}</div>
    </Link>
  );
}
