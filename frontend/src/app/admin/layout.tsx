import { ZonaAdministracion } from "@/components/zona-administracion";

export default function LayoutAdministracion({ children }: LayoutProps<"/admin">) {
  return (
    <main className="panel-admin">
      <ZonaAdministracion>{children}</ZonaAdministracion>
    </main>
  );
}
