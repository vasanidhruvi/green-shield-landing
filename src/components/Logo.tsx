import { Leaf } from "lucide-react";

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-2">
      <Leaf className="h-6 w-6 text-primary" />
      <span className="text-xl font-bold tracking-tight text-foreground">
        Green Shield
      </span>
    </a>
  );
}
