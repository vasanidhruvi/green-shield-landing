import Image from "next/image";

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-2">
      <Image
        src="/logo.png"
        alt="Green Shield Logo"
        width={36}
        height={36}
        className="h-9 w-9"
      />
      <span className="text-xl font-bold tracking-tight text-foreground">
        Green Shield
      </span>
    </a>
  );
}
