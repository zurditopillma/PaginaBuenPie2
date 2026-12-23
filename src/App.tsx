import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Sidebar } from '@/components/layout/Sidebar';
import { TopBar } from '@/components/layout/TopBar';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/routes/HomePage';
import { LeaguePage } from '@/routes/LeaguePage';
import { ChampionsPage } from '@/routes/ChampionsPage';
import { WorldCupPage } from '@/routes/WorldCupPage';
import { NationalTeamsPage } from '@/routes/NationalTeamsPage';
import { queryDefaults } from '@/lib/football.queries';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: queryDefaults.staleTime,
      gcTime: queryDefaults.gcTime,
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="flex min-h-screen">
          <Sidebar
            collapsed={collapsed}
            onToggleCollapse={() => setCollapsed((c) => !c)}
            mobileOpen={mobileOpen}
            onMobileClose={() => setMobileOpen(false)}
          />
          <div className="flex min-w-0 flex-1 flex-col">
            <TopBar onOpenSidebar={() => setMobileOpen(true)} />
            <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/liga/:slug" element={<LeaguePage />} />
                <Route path="/champions" element={<ChampionsPage />} />
                <Route path="/mundial" element={<WorldCupPage />} />
                <Route path="/selecciones" element={<NationalTeamsPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
