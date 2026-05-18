import Link from "next/link";

export default function ComingSoon({ title, icon, backHref }: { title: string; icon: string; backHref: string }) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-7xl mb-6">{icon}</div>
        <h1 className="text-3xl font-bold mb-3">{title}</h1>
        <p className="text-gray-400 mb-8">Esta sección está en construcción. Pronto estará disponible.</p>
        <span className="inline-block bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm px-4 py-2 rounded-full mb-8">
          🚧 En desarrollo
        </span>
        <div className="block">
          <Link href={backHref} className="text-gray-400 hover:text-white transition-colors">
            ← Volver al dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
