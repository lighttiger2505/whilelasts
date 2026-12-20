import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import { useI18n } from "@/i18n";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 font-serif text-2xl">
            <img src="/favicon.svg" alt="" className="h-8 w-8" />
            {t.common.appName}
          </Link>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-12">
        <Outlet />
      </main>

      <footer className="border-t">
        <div className="container mx-auto px-4 py-5 text-xs text-muted-foreground">
          {t.common.copyright}
        </div>
      </footer>

      {import.meta.env.DEV && <TanStackRouterDevtools />}
    </div>
  );
}
