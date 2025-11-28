import { Outlet } from '@tanstack/react-router';
import { Header } from './Header';
import { MadeWithApplaa } from './made-with-applaa';

export function Layout() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <MadeWithApplaa />
    </div>
  );
}