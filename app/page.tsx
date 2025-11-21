'use client';

import { FormEvent } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

import { BlogSlider } from '@/components/blog-slider';
import { TestimonialsSlider } from '@/components/testimonials-slider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CircularProgress } from '@/components/ui/circular-progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const servicios = [
  {
    titulo: 'Pasaporte español prioritario',
    descripcion:
      'Reserva de cita, revisión de documentación y seguimiento hasta la recogida en comisaría.',
  },
  {
    titulo: 'DNI y NIE para residentes',
    descripcion:
      'Orientación integral para primera expedición, renovaciones y prórrogas de NIE temporal.',
  },
  {
    titulo: 'Permiso de conducir DGT',
    descripcion:
      'Coordinamos test psicotécnico, tasas y presentación ante la Jefatura Provincial.',
  },
  {
    titulo: 'Residencias y autorizaciones',
    descripcion:
      'Soporte para residencia por trabajo, arraigo, teletrabajo internacional y familiares.',
  },
];

const indicadores = [
  { valor: 315, etiqueta: 'Trámites completados' },
  { valor: 966, etiqueta: 'Personas asesoradas' },
  { valor: 42, etiqueta: 'Provincias atendidas' },
];

const pasosPedido = [
  {
    titulo: '1. Describe tu necesidad',
    detalle:
      'Cuéntanos el documento español que necesitas y la comunidad autónoma donde resides.',
  },
  {
    titulo: '2. Preparamos el plan',
    detalle:
      'Recibes un checklist personalizado con tasas oficiales, plazos y citas recomendadas.',
  },
  {
    titulo: '3. Acompañamiento continuo',
    detalle:
      'Seguimos cada hito hasta que obtienes tu documento o resolución en España.',
  },
];

export default function Home() {
  const handleOrderSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const nombre = formData.get('nombre');
    const email = formData.get('email');
    const servicio = formData.get('servicio');
    const mensaje = formData.get('mensaje');

    const subject = encodeURIComponent(`Solicitud desde Top Docs España - ${servicio}`);
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nEmail: ${email}\nServicio: ${servicio}\n\nMensaje:\n${mensaje}`
    );

    window.location.href = `mailto:contact@topdocs.es?subject=${subject}&body=${body}`;
  };

  return (
    <main className="space-y-24 pb-24">
      <motion.section
        id="inicio"
        className="relative overflow-hidden min-h-[80vh] flex items-center justify-center w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/29402986/pexels-photo-29402986.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <motion.div
          className="relative z-20 mx-auto max-w-6xl w-full px-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-tight text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Documentación oficial guiada en España
          </motion.h1>
          <motion.p
            className="mt-6 text-lg md:text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Aceleramos tus trámites ante el Ministerio del Interior, DGT y Oficinas de Extranjería
            con orientación paso a paso, documentación revisada y seguimiento real.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <Link href="/#servicios">
              <Button size="lg">Ver servicios</Button>
            </Link>
            <Link href="/#pedidos">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Hacer un pedido
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </motion.section>

      <div className="mx-auto max-w-6xl px-4 space-y-20">
        <motion.section
          id="servicios"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-2xl font-semibold">
            Servicios principales en España
          </motion.h2>
          <motion.div
            variants={staggerContainer}
            className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {servicios.map((servicio) => (
              <motion.div key={servicio.titulo} variants={fadeInUp}>
                <Card className="h-full border-zinc-200">
                <CardHeader>
                    <CardTitle>{servicio.titulo}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-zinc-700">{servicio.descripcion}</p>
                </CardContent>
              </Card>
            </motion.div>
            ))}
          </motion.div>
          
          {/* Driver's License Images Section */}
          <motion.div
            variants={staggerContainer}
            className="mt-12"
          >
            <motion.h3 variants={fadeInUp} className="text-xl font-semibold mb-6">
              Permiso de conducir español (DGT)
            </motion.h3>
            <motion.div
              variants={staggerContainer}
              className="grid gap-6 sm:grid-cols-2"
            >
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Anverso del permiso</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative aspect-[85.6/53.98] overflow-hidden rounded-lg border border-zinc-200">
                      <Image
                        src="https://road-safety.transport.ec.europa.eu/sites/default/files/styles/oe_theme_medium_no_crop/public/2021-09/es-es4-recto-lr.jpg?itok=hgQQQzbb"
                        alt="Anverso del permiso de conducir español DGT"
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Reverso del permiso</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative aspect-[85.6/53.98] overflow-hidden rounded-lg border border-zinc-200">
                      <Image
                        src="https://road-safety.transport.ec.europa.eu/sites/default/files/styles/oe_theme_medium_no_crop/public/2021-09/es-es4-verso-lr.jpg?itok=CUcrOmmh"
                        alt="Reverso del permiso de conducir español DGT"
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Passport Images Section */}
          <motion.div
            variants={staggerContainer}
            className="mt-12"
          >
            <motion.h3 variants={fadeInUp} className="text-xl font-semibold mb-6">
              Pasaporte español
            </motion.h3>
            <motion.div
              variants={staggerContainer}
              className="grid gap-6 sm:grid-cols-2"
            >
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Pasaporte español</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative aspect-[125/88] overflow-hidden rounded-lg border border-zinc-200">
                      <Image
                        src="https://preview.redd.it/spanish-filipino-passports-v0-8a8kz3xulbhe1.jpeg?width=1080&crop=smart&auto=webp&s=960aae1ecca9aceceb03c2bb918551d1e8540672"
                        alt="Pasaporte español"
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Pasaporte español (vista detallada)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="relative aspect-[125/88] overflow-hidden rounded-lg border border-zinc-200">
                      <Image
                        src="https://images.ctfassets.net/icup9dtik4s2/24KOixqGsw4pFLYdx9DrCg/87fea39336b80f23d4e628aee8ac717c/Spain-passport.jpg"
                        alt="Pasaporte español detallado"
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="mt-10 grid gap-6 lg:grid-cols-2"
          >
            <motion.div variants={fadeInUp}>
              <Card>
                <CardHeader>
                  <CardTitle>Coordinación con organismos españoles</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Nos alineamos con los requisitos del Ministerio del Interior, la Policía
                    Nacional, la DGT y las Delegaciones del Gobierno para que llegues a la cita con
                    todo listo y sin rechazos.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-zinc-700">
                    <li>Revisión de tasas, modelos oficiales y citas previas</li>
                    <li>Recordatorios de plazos máximos por comunidad autónoma</li>
                    <li>Alertas cuando falta algún justificante</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
            <motion.div variants={fadeInUp}>
              <Card>
                <CardHeader>
                  <CardTitle>Confidencialidad y datos protegidos</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>
                    Solo recopilamos la información imprescindible para asesorarte. Todo se gestiona
                    con comunicaciones cifradas y procedimientos internos auditables.
                  </p>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-zinc-700">
                    <li>Verificación doble antes de compartir documentos</li>
                    <li>Canales privados para empresas y despachos</li>
                    <li>Eliminación segura tras finalizar el trámite</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </motion.section>

        <motion.section
          id="sobre"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid gap-8 lg:grid-cols-2 items-center"
        >
          <motion.div variants={fadeInUp} className="space-y-4 md:space-y-6">
            <p className="text-teal-600 font-semibold uppercase text-sm tracking-[0.3em]">
              Top Docs España
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-zinc-900">
              Más de 25 años acompañando trámites nacionales
            </h2>
            <p className="text-lg text-zinc-800">
              Centralizamos la gestión documental para residentes, empresas y profesionales que
              necesitan un interlocutor único en España. Trabajamos mano a mano con gestorías,
              despachos de movilidad y departamentos de RRHH.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-teal-600"></div>
                <p className="text-zinc-800 font-medium">
                  Expedición y renovación de documentos españoles oficiales
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-teal-600"></div>
                <p className="text-zinc-800 font-medium">
                  Tramitación coordinada para familias, empresas y estudiantes
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-teal-600"></div>
                <p className="text-zinc-800 font-medium">
                  Actualización constante de normativa estatal y autonómica
                </p>
              </div>
            </div>
            <p className="text-base text-zinc-700 leading-relaxed">
              Operamos con equipos bilingües en Madrid, Barcelona y Valencia para agilizar citas y
              coordinar envíos. Todo el servicio está diseñado para trámites españoles, sin
              externalizar a otros países.
            </p>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="relative overflow-hidden rounded-xl aspect-4/3"
          >
            <Image
              src="https://images.pexels.com/photos/4922080/pexels-photo-4922080.jpeg"
              alt="Persona revisando documentación española"
              width={800}
              height={600}
              className="w-full h-full object-cover rounded-xl"
              unoptimized
            />
          </motion.div>
        </motion.section>
      </div>

      <motion.section
        id="sobre-mision"
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-100px' }}
        variants={fadeInUp}
        className="w-full bg-teal-600 text-white py-12 md:py-16 lg:py-20 px-4 md:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <motion.h2
            variants={fadeInUp}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-center max-w-4xl mx-auto leading-tight mb-8"
          >
            Nuestra misión es que cada trámite español llegue a la ventanilla perfecto
          </motion.h2>
          <motion.div variants={fadeInUp} className="flex justify-center">
            <Link href="/#pedidos">
              <Button
                size="lg"
                className="bg-white text-zinc-900 hover:bg-zinc-100 font-semibold"
              >
                Habla con un asesor
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <div className="mx-auto max-w-6xl px-4 space-y-20">
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid gap-8 lg:grid-cols-2 items-center"
        >
          <motion.div variants={fadeInUp} className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
              {indicadores.map((indicador) => (
              <CircularProgress
                  key={indicador.etiqueta}
                  value={indicador.valor}
                max={1000}
                suffix="+"
                  label={indicador.etiqueta}
                size={120}
              />
              ))}
            </div>
            <div className="pt-4">
              <p className="text-xl md:text-2xl font-semibold text-zinc-900 mb-4">
                Nos confían nuevos trámites cada semana en España
              </p>
              <p className="text-base text-zinc-700 leading-relaxed">
                Coordinamos permisos para expatriados, empresas tecnológicas, conductores
                profesionales y familias que necesitan orden y claridad en sus expedientes ante la
                administración española.
              </p>
            </div>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="relative overflow-hidden rounded-xl aspect-4/3"
          >
            <Image
              src="https://images.pexels.com/photos/45113/pexels-photo-45113.jpeg"
              alt="Profesionales tramitando documentación en España"
              width={800}
              height={600}
              className="w-full h-full object-cover rounded-xl"
              unoptimized
            />
          </motion.div>
        </motion.section>
      </div>

      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: '-100px' }}
        variants={staggerContainer}
        className="w-full bg-teal-600 text-white py-12 md:py-16 px-4 md:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 md:grid-cols-2 items-center">
            <motion.div variants={fadeInUp}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
                Operativa nacional con equipo en horario español
              </h2>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              className="flex justify-center md:justify-end"
            >
              <Link href="/#pedidos">
                <Button
                  size="lg"
                  className="w-full md:w-auto bg-white text-zinc-900 hover:bg-zinc-100 font-semibold"
                >
                  Agenda una llamada
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <div className="mx-auto max-w-6xl px-4 space-y-20">
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.h2 variants={fadeInUp} className="text-2xl font-semibold">
            Por qué elegir Top Docs España
          </motion.h2>
          <ul className="mt-4 space-y-2 text-zinc-900 text-sm md:text-base">
            <li>Asesoría 100% enfocada en requisitos españoles y europeos.</li>
            <li>Control de calidad documental antes de cada cita presencial.</li>
            <li>Protocolos de seguridad y confidencialidad auditados.</li>
            <li>Soporte continuo por correo, teléfono y videollamada.</li>
          </ul>
        </motion.section>

        <section>
          <h2 className="text-2xl font-semibold">Cómo funciona</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {pasosPedido.map((paso) => (
              <Card key={paso.titulo}>
                <CardHeader>
                  <CardTitle>{paso.titulo}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-zinc-700">{paso.detalle}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-0 overflow-hidden rounded-xl"
        >
          <motion.div
            variants={fadeInUp}
            className="bg-teal-600 text-white p-8 md:p-12 lg:p-16 flex flex-col justify-center relative"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Confianza verificada en toda España
            </h2>
            <div className="relative mt-8 aspect-4/3 rounded-lg overflow-hidden">
              <Image
                src="https://images.ctfassets.net/icup9dtik4s2/24KOixqGsw4pFLYdx9DrCg/87fea39336b80f23d4e628aee8ac717c/Spain-passport.jpg"
                alt="Pasaporte español"
                width={800}
                height={600}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="bg-white p-8 md:p-12 lg:p-16 flex flex-col justify-center relative"
          >
            <p className="text-sm text-zinc-600 uppercase tracking-wide mb-2">
              Aliados institucionales
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-zinc-900 mb-6">
              Nuestro compromiso con España
            </h2>
            <p className="text-lg text-zinc-700 mb-8 leading-relaxed">
              Coordinamos con comisarías, jefaturas provinciales y consulados para ofrecer respuesta
              realista y actualizada sobre cada trámite dentro del territorio español.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center shrink-0">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-zinc-900 mb-2">Red nacional</h3>
                  <p className="text-zinc-700">
                    Equipo en Madrid, Barcelona, Valencia, Bilbao y Sevilla para cubrir citas y
                    entregas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center shrink-0">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-zinc-900 mb-2">Calidad y legalidad</h3>
                  <p className="text-zinc-700">
                    Cada expediente se revisa con listas de control alineadas a la normativa española
                    vigente.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-8 aspect-4/3 rounded-lg overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/1058959/pexels-photo-1058959.jpeg"
                alt="Documentación española organizada"
                width={800}
                height={600}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
          </motion.div>
        </motion.section>

        <section id="opiniones">
          <h2 className="text-2xl font-semibold">Opiniones reales</h2>
          <p className="mt-2 text-zinc-600 mb-8">
            Experiencias de residentes y empresas que gestionan sus trámites en España con nosotros.
          </p>
          <TestimonialsSlider />
        </section>

        <motion.section
          id="noticias"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl font-semibold text-center mb-8"
          >
            Noticias sobre documentación en España
          </motion.h2>
          <BlogSlider />
        </motion.section>

        <section id="pedidos">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <p className="text-teal-600 font-semibold uppercase text-sm tracking-[0.4em]">
                Solicitar servicio
              </p>
              <h2 className="text-3xl font-semibold">Realiza tu pedido desde España</h2>
              <p className="text-zinc-700">
                Escríbenos a <a className="text-teal-600" href="mailto:contact@topdocs.es">contact@topdocs.es</a>{' '}
                o completa el formulario. Te responderemos en horario laboral español con el plan de
                acción y las tasas oficiales.
              </p>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-semibold text-zinc-900">Correo directo</p>
                  <a className="text-teal-600" href="mailto:contact@topdocs.es">
                    contact@topdocs.es
                  </a>
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900">Horario</p>
                  <p className="text-zinc-700">Lunes a viernes · 09:00 - 19:00 CET</p>
                </div>
              </div>
              <div className="rounded-xl border border-zinc-200 p-6 space-y-3 bg-zinc-50">
                <p className="text-sm text-zinc-600">
                  También atendemos peticiones urgentes para viajes, trámites de extranjería o
                  renovaciones con fecha límite en España. Indícalo en el mensaje y priorizaremos tu
                  caso.
                </p>
              </div>
          </div>
            <Card className="border-zinc-200 shadow-sm">
              <CardHeader>
                <CardTitle>Formulario de pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" onSubmit={handleOrderSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="nombre">Nombre y apellidos</Label>
                    <Input id="nombre" name="nombre" placeholder="María García" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo electrónico</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="maria@empresa.es"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="servicio">Servicio español que necesitas</Label>
                    <Input
                      id="servicio"
                      name="servicio"
                      placeholder="Renovación de DNI en Madrid"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mensaje">Contexto adicional</Label>
                    <Textarea
                      id="mensaje"
                      name="mensaje"
                      rows={4}
                      placeholder="Cuéntanos tu situación, plazos y provincia donde tramitarás."
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Enviar pedido
                  </Button>
                  <p className="text-xs text-zinc-500">
                    Al enviar aceptas que te contactemos desde contact@topdocs.es para continuar con
                    el expediente en España.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </main>
  );
}
