import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#F7F6F2" }}>
      {/* Header mínimo */}
      <header
        className="sticky top-0 z-50 w-full"
        style={{
          background: "rgba(247,246,242,0.85)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors"
            style={{ color: "rgba(17,17,17,0.5)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#111")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(17,17,17,0.5)")}
          >
            <ArrowLeft size={16} />
            Volver
          </Link>
        </div>
      </header>

      {/* Contenido — por ahora en blanco */}
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center px-6">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "rgba(17,17,17,0.3)" }}
          >
            Proyecto · {slug}
          </p>
          <h1
            className="text-4xl font-black mb-4"
            style={{ color: "#111" }}
          >
            Próximamente
          </h1>
          <p style={{ color: "rgba(17,17,17,0.4)" }} className="text-base">
            Esta página está en construcción. Volvé pronto.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85"
            style={{ background: "#F4682B" }}
          >
            <ArrowLeft size={15} />
            Ir al inicio
          </Link>
        </div>
      </main>
    </div>
  );
}
