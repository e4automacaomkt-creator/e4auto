import { Outlet, Link, createRootRoute, HeadContent, Scripts, useLocation } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "E4 Automação | Painéis Elétricos e Automação Industrial no Brasil" },
      { name: "description", content: "E4 Automação: Especialista em painéis elétricos industriais certificados IEC 61439, CCM, CLP e Telemetria para saneamento e indústrias em todo o Brasil." },
      { name: "keywords", content: "automação industrial, painéis elétricos, IEC 61439, CCM, CLP, telemetria saneamento, quadros elétricos, engenharia elétrica Brasil, automação Londrina, montagem de painéis, saneamento básico tecnologia" },
      { name: "geo.region", content: "BR" },
      { name: "geo.placename", content: "Brasil" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "author", content: "E4 Automação" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:title", content: "E4 Automação | Painéis Elétricos e Automação Industrial no Brasil" },
      { property: "og:description", content: "E4 Automação: Especialista em painéis elétricos industriais certificados IEC 61439, CCM, CLP e Telemetria para saneamento e indústrias em todo o Brasil." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "E4 Automação" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "E4 Automação | Painéis Elétricos e Automação Industrial no Brasil" },
      { name: "twitter:description", content: "E4 Automação: Especialista em painéis elétricos industriais certificados IEC 61439, CCM, CLP e Telemetria para saneamento e indústrias em todo o Brasil." },
      { property: "og:image", content: "https://remixe4automacao.lovable.app/hero-industrial.jpg" },
      { name: "twitter:image", content: "https://remixe4automacao.lovable.app/hero-industrial.jpg" },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "/logo-e4.png" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;900&family=Orbitron:wght@400;700;900&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const location = useLocation();
  const isCriativosPage = location.pathname === "/criativos" || location.pathname === "/apresentacaoe4";

  return (
    <>
      {!isCriativosPage && <Navigation />}
      <main className={!isCriativosPage ? "min-h-screen" : ""}>
        <Outlet />
      </main>
      {!isCriativosPage && (
        <>
          <Footer />
          <WhatsAppButton />
        </>
      )}
      <Toaster richColors position="top-center" />
    </>
  );
}
