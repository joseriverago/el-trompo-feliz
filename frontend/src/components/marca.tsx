import Link from "next/link";

export function Marca({ inversa = false }: { inversa?: boolean }) {
  return (
    <Link href="/" className="marca" aria-label="El Trompo Feliz, inicio">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={inversa ? "/marca/logo-claro.webp" : "/marca/logo.webp"} alt="El Trompo Feliz" width="320" height="76" />
    </Link>
  );
}
