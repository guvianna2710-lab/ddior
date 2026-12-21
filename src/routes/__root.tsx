import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Outlet, Link, createRootRouteWithContext, HeadContent } from '@tanstack/react-router';
import { Header, Footer } from '@/components/layout';
import { Cursor, Curtain } from '@/components/chrome';
import { VisitBeacon } from '@/components/visits';

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: Root,
  notFoundComponent: () => (
    <main className="container page-pad center-box" data-tone="night">
      <span className="eyebrow">404</span>
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado.</p>
      <Link to="/" className="btn btn-gold">Voltar ao início</Link>
    </main>
  ),
  errorComponent: ({ reset }) => (
    <main className="container page-pad center-box">
      <h1>Algo não carregou</h1>
      <p>Verifique sua conexão e tente de novo.</p>
      <button className="btn btn-gold" onClick={() => { reset(); location.reload(); }}>Tentar novamente</button>
    </main>
  ),
});

function Root() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <HeadContent />
      <Curtain />
      <VisitBeacon />
      <Header />
      <Outlet />
      <Footer />
      <Cursor />
    </QueryClientProvider>
  );
}
