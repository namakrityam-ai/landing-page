import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";

const NotFound = () => {
  useEffect(() => {
    document.title = "404 — Page Not Found | NAMA Krityam";
  }, []);

  return (
    <PageLayout>
      <section className="flex min-h-[75vh] items-center justify-center bg-white py-20 text-center">
        <div className="container-page max-w-xl">
          <span className="eyebrow">HTTP 404</span>
          <h1 className="mt-6 text-6xl font-bold tracking-tight text-zinc-950 sm:text-8xl">
            404
          </h1>
          <h2 className="mt-4 text-2xl font-bold text-zinc-950">
            Route not found
          </h2>
          <p className="mt-3 text-sm text-zinc-600 md:text-base">
            The requested path does not exist or has been relocated within our architecture.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Home
          </Link>
        </div>
      </section>
    </PageLayout>
  );
};

export default NotFound;
