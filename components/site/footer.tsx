import Link from "next/link";

const serviceLinks = [
  { href: "/#servicios", label: "Pasaporte español" },
  { href: "/#servicios", label: "DNI / NIE" },
  { href: "/#servicios", label: "Permiso de conducir DGT" },
  { href: "/#servicios", label: "Permiso de residencia" },
  { href: "/#servicios", label: "Permisos laborales" },
];

const quickLinks = [
  { href: "/#sobre", label: "Sobre nosotros" },
  { href: "/#noticias", label: "Noticias" },
  { href: "/#opiniones", label: "Opiniones" },
  { href: "/#pedidos", label: "Realizar pedido" },
  { href: "/#pedidos", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="w-full bg-teal-600 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold mb-4 uppercase">Top Docs España</h3>
            <p className="text-sm text-white/90 mb-4">
              Acompañamos a residentes y empresas en España con orientación oficial
              para trámites de identidad, movilidad y permisos ante organismos como
              el Ministerio del Interior, la DGT y las Oficinas de Extranjería.
            </p>
            <div className="flex items-center gap-2 text-sm mt-2">
              <span>📧</span>
              <a href="mailto:contact@topdocs.es" className="hover:text-white/80 transition-colors">
                contact@topdocs.es
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/90 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces rápidos</h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-white/90 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Compromiso</h3>
            <ul className="space-y-2 text-sm">
              <li>Operamos con asesoría transparente y confidencial.</li>
              <li>Nos alineamos con la normativa española vigente.</li>
              <li>Atención personalizada para particulares y empresas.</li>
              <li>Soporte híbrido: teléfono, correo y cita virtual.</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/80">
            <p>© {new Date().getFullYear()} Top Docs España. Todos los derechos reservados.</p>
            <p className="text-center md:text-right">Soluciones documentales centradas en España.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}