import Image from "next/image";

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-3">
      <Image
        src="/logo.png"
        alt="Green Shield Logo"
        width={40}
        height={40}
        className="h-10 w-10"
      />
      <span className="text-xl font-bold tracking-tight text-foreground">
        Green Shield
      </span>
    </a>
  );
}
