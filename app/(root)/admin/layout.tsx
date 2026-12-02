import { Suspense, type ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <Suspense fallback={<p>Cargando administración…</p>}>{children}</Suspense>;
}
