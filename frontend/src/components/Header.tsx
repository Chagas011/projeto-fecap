import { Book } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-2 font-bold text-lg">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ background: "var(--gradient-primary)" }}
          >
            <Book className="h-4 w-4 text-primary-foreground" />
          </div>
          FECAP
        </div>
      </div>
    </header>
  );
}
