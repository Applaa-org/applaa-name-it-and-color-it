import { Paintbrush } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <Link to="/" className="mr-6 flex items-center space-x-2">
          <Paintbrush className="h-6 w-6 text-primary" />
          <span className="font-bold sm:inline-block bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            Kid's Drawing Board
          </span>
        </Link>
      </div>
    </header>
  );
}