"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Nuevas citas para DNI 4.0 en Madrid y Barcelona",
    excerpt:
      "La Policía Nacional abre turnos extraordinarios para agilizar la emisión del DNI electrónico y pasaportes. Guía completa sobre cómo obtener un pasaporte, sacar cita para pasaporte, cómo sacar el pasaporte, requisitos para sacar pasaporte, dónde puedo tramitar mi pasaporte, y cómo sacar mi pasaporte por primera vez.",
    image: "https://preview.redd.it/spanish-filipino-passports-v0-8a8kz3xulbhe1.jpeg?width=1080&crop=smart&auto=webp&s=960aae1ecca9aceceb03c2bb918551d1e8540672",
    date: "16 de octubre de 2025",
    author: "Ministerio del Interior",
    slug: "nuevas-citas-dni-4-0-madrid-barcelona",
  },
  {
    id: 2,
    title: "La DGT amplía los exámenes prácticos en Andalucía",
    excerpt:
      "Se incorporan nuevos examinadores y horarios continuos para reducir el tiempo de espera y facilitar la obtención del permiso B en Sevilla y Málaga. Información sobre licencia de conducir, carnet de conducir, licencia internacional de conducir, sacar licencia de conducir, examenes para licencia de conducir, requisitos para sacar licencia de conducir, y conducir en el extranjero.",
    image: "https://road-safety.transport.ec.europa.eu/sites/default/files/styles/oe_theme_medium_no_crop/public/2021-09/es-es4-recto-lr.jpg?itok=hgQQQzbb",
    date: "15 de octubre de 2025",
    author: "DGT",
    slug: "dgt-amplia-examenes-practicos-andalucia",
  },
  {
    id: 3,
    title: "Residencias para profesionales digitales en Valencia",
    excerpt:
      "La Oficina de Extranjería estrena un canal prioritario para visados de teletrabajo y emprendedores que acrediten inversión en España.",
    image: "https://images.pexels.com/photos/45113/pexels-photo-45113.jpeg",
    date: "14 de octubre de 2025",
    author: "Gobierno de España",
    slug: "residencias-profesionales-digitales-valencia",
  },
  {
    id: 4,
    title: "El NIE temporal se podrá renovar en línea",
    excerpt:
      "Un nuevo formulario telemático permitirá prorrogar el NIE de estudiantes y técnicos desplazados sin acudir físicamente a la comisaría.",
    image: "https://images.pexels.com/photos/4922080/pexels-photo-4922080.jpeg",
    date: "13 de octubre de 2025",
    author: "Policía Nacional",
    slug: "nie-temporal-renovar-linea",
  },
  {
    id: 5,
    title: "Cataluña adapta el padrón digital para trámites consulares",
    excerpt:
      "Ayuntamientos metropolitanos facilitarán certificados electrónicos válidos ante consulados españoles y centros de expedición de pasaporte.",
    image: "https://images.pexels.com/photos/29402986/pexels-photo-29402986.jpeg",
    date: "11 de octubre de 2025",
    author: "Generalitat de Catalunya",
    slug: "cataluna-padron-digital-tramites-consulares",
  },
  {
    id: 6,
    title: "Renovar permiso de residencia en España: Guía completa 2025",
    excerpt:
      "Proceso actualizado para renovar permiso de residencia en España. Documentación necesaria, plazos, tasas y requisitos por tipo de residencia. Asesoramiento especializado para renovación de permiso de residencia temporal y permanente.",
    image: "https://images.pexels.com/photos/45113/pexels-photo-45113.jpeg",
    date: "17 de octubre de 2025",
    author: "Oficina de Extranjería",
    slug: "renovar-permiso-residencia-espana-guia-completa-2025",
  },
  {
    id: 7,
    title: "Qué papeles necesito para solicitar permiso de residencia en España",
    excerpt:
      "Lista completa de documentos y papeles necesarios para solicitar permiso de residencia en España. Guía detallada sobre qué papeles necesitas para permiso de residencia por trabajo, familia, arraigo o estudios. Requisitos actualizados 2025.",
    image: "https://images.pexels.com/photos/4922080/pexels-photo-4922080.jpeg",
    date: "18 de octubre de 2025",
    author: "Ministerio de Inclusión",
    slug: "que-papeles-necesito-solicitar-permiso-residencia-espana",
  },
  {
    id: 8,
    title: "Solicitar permiso de residencia en España: Proceso paso a paso 2025",
    excerpt:
      "Guía completa para solicitar permiso de residencia en España. Cómo solicitar permiso de residencia, requisitos, documentación, plazos y costes. Asesoramiento para solicitar permiso de residencia temporal, permanente o por trabajo en España.",
    image: "https://images.pexels.com/photos/29402986/pexels-photo-29402986.jpeg",
    date: "19 de octubre de 2025",
    author: "Oficina de Extranjería",
    slug: "solicitar-permiso-residencia-espana-proceso-paso-paso-2025",
  },
];

export function BlogSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(4);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);
    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const totalSlides = Math.ceil(blogPosts.length / visibleCount);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 6000);

    return () => clearInterval(interval);
  }, [totalSlides]);

  const getVisiblePosts = () => {
    const start = currentIndex * visibleCount;
    return blogPosts.slice(start, start + visibleCount);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return (
    <div className="relative">
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="wait">
          {getVisiblePosts().map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Link
                href={`/blog/${post.slug}`}
                prefetch={false}
              >
                <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="relative aspect-video overflow-hidden rounded-t-xl">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={560}
                      height={420}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  </div>
                  <CardContent className="pt-4">
                    <div className="flex items-center gap-2 text-xs text-zinc-600 mb-2">
                      <span>{post.author}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-900 mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-zinc-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="text-sm font-medium text-teal-600 hover:text-teal-700">
                      Read More →
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4 mt-8">
        <button
          onClick={goToPrev}
          className="p-2 rounded-full border border-zinc-300 hover:bg-teal-50 hover:border-teal-600 transition-colors"
          aria-label="Previous posts"
        >
          <svg
            className="w-5 h-5 text-zinc-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <div className="flex gap-2">
          {[...Array(totalSlides)].map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? "bg-teal-600 w-8"
                  : "bg-zinc-300 hover:bg-zinc-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={goToNext}
          className="p-2 rounded-full border border-zinc-300 hover:bg-teal-50 hover:border-teal-600 transition-colors"
          aria-label="Next posts"
        >
          <svg
            className="w-5 h-5 text-zinc-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

