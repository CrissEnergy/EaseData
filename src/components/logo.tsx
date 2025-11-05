import Link from 'next/link';
import { Database } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group" aria-label="Go to homepage">
      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
        <Database className="h-6 w-6 text-primary" />
      </div>
      <span className="text-xl font-bold tracking-tighter text-foreground">
        EasePlug
      </span>
    </Link>
  );
}
