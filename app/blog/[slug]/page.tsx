'use client';

import { use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const blogPosts: Record<string, {
  title: string;
  content: string[];
  image: string;
  date: string;
  author: string;
  references?: { title: string; url: string }[];
}> = {
  'renovar-permiso-residencia-espana-guia-completa-2025': {
    title: 'Renovar permiso de residencia en España: Guía completa 2025',
    image: 'https://images.pexels.com/photos/45113/pexels-photo-45113.jpeg',
    date: '17 de octubre de 2025',
    author: 'Oficina de Extranjería',
    content: [
      'Renovar permiso de residencia en España es un proceso que requiere planificación y documentación adecuada. Esta guía te ayudará a entender todo lo necesario para renovar permiso de residencia temporal o permanente en territorio español. Si necesitas renovar tarjeta de residencia o renovar NIE, este artículo cubre todos los aspectos del proceso de renovación permiso residencia.',
      'El proceso para renovar permiso de residencia varía según el tipo de autorización que poseas. Es fundamental iniciar la renovación antes de que expire tu permiso actual, preferiblemente con 60 días de antelación. Muchas personas buscan información sobre cómo renovar permiso residencia, especialmente cuando se acerca la fecha de expiración de su tarjeta de residencia.',
      'Documentación necesaria para renovar permiso de residencia:',
      '• Formulario EX-00 o EX-11 según corresponda',
      '• Pasaporte válido y en vigor',
      '• Tarjeta de residencia actual (original y fotocopia) - si necesitas renovar tarjeta de residencia',
      '• Justificante de empadronamiento actualizado',
      '• Contrato de trabajo o justificante de recursos económicos',
      '• Seguro médico público o privado',
      '• Justificante de pago de tasas (modelo 790)',
      '• Tres fotografías recientes tamaño carnet',
      'Para renovar permiso de residencia por trabajo, necesitarás además:',
      '• Contrato de trabajo o prórroga del mismo',
      '• Vida laboral actualizada de la Seguridad Social',
      '• Certificado de empresa confirmando la relación laboral',
      'Si vas a renovar permiso de residencia por familia o renovar tarjeta familiar, deberás aportar:',
      '• Libro de familia o certificado de matrimonio',
      '• Documentación del familiar español o comunitario',
      '• Justificante de convivencia',
      'Plazos para renovar permiso de residencia:',
      'La solicitud para renovar permiso de residencia debe presentarse durante los 60 días anteriores a la fecha de expiración o en los 90 días posteriores. El plazo renovar residencia es crítico: presentar fuera de estos plazos puede resultar en la denegación de la renovación. Si tu tarjeta de residencia está próxima a vencer, es importante iniciar el proceso de renovación permiso residencia con suficiente antelación.',
      'Tasas para renovar permiso de residencia:',
      'El coste para renovar permiso de residencia es de aproximadamente 80 euros (tasa 790-052). Esta tasa debe pagarse antes de presentar la solicitud y el justificante debe incluirse en el expediente. Al renovar tarjeta de residencia, también deberás abonar la tasa correspondiente a la expedición del nuevo documento.',
      'Dónde renovar permiso de residencia:',
      'Puedes renovar permiso de residencia en la Oficina de Extranjería correspondiente a tu provincia, o a través de la plataforma online del Ministerio de Inclusión, Seguridad Social y Migraciones. Algunas comunidades autónomas también permiten la renovación en sus sedes. Para renovar NIE o renovar tarjeta de residencia, puedes consultar la oficina más cercana a tu domicilio.',
      'Consejos importantes al renovar permiso de residencia:',
      '• Revisa que toda la documentación esté actualizada y traducida si es necesario',
      '• Mantén copias de todos los documentos presentados',
      '• Guarda el resguardo de la solicitud para hacer seguimiento',
      '• Consulta el estado de tu trámite online regularmente',
      'Si tu solicitud para renovar permiso de residencia es denegada, dispones de un plazo de un mes para presentar recurso de reposición o alzada ante la misma autoridad que dictó la resolución. En caso de renovar tarjeta de residencia rechazada, es recomendable consultar con un asesor especializado.',
    ],
    references: [
      {
        title: 'Ministerio de Inclusión, Seguridad Social y Migraciones - Renovación de permisos',
        url: 'https://www.inclusion.gob.es/',
      },
      {
        title: 'Modelo EX-00 - Solicitud de renovación de autorización de residencia',
        url: 'https://www.inclusion.gob.es/',
      },
      {
        title: 'Tasa 790-052 - Renovación de autorizaciones de residencia',
        url: 'https://www.inclusion.gob.es/',
      },
    ],
  },
  'que-papeles-necesito-solicitar-permiso-residencia-espana': {
    title: 'Qué papeles necesito para solicitar permiso de residencia en España',
    image: 'https://images.pexels.com/photos/4922080/pexels-photo-4922080.jpeg',
    date: '18 de octubre de 2025',
    author: 'Ministerio de Inclusión',
    content: [
      'Si te preguntas qué papeles necesito para solicitar permiso de residencia en España, esta guía detallada te ayudará a preparar toda la documentación requerida. Los documentos permiso residencia varían según tu situación, pero aquí encontrarás una lista completa de los papeles permiso residencia necesarios para cada caso.',
      'Los papeles necesarios para solicitar permiso de residencia varían según el tipo de autorización que busques: trabajo, familia, arraigo, estudios o inversión. Conocer los requisitos permiso residencia es fundamental antes de iniciar tu trámite. La documentación permiso residencia debe estar completa y actualizada para evitar rechazos.',
      'Papeles básicos para solicitar permiso de residencia (todos los casos):',
      '• Pasaporte válido y en vigor (original y fotocopia de todas las páginas)',
      '• Formulario oficial EX-00, EX-01, EX-02 o EX-10 según el tipo de residencia',
      '• Certificado de antecedentes penales del país de origen (traducido y apostillado)',
      '• Certificado médico oficial (según modelo establecido)',
      '• Justificante de pago de tasas (modelo 790)',
      '• Tres fotografías recientes tamaño carnet, fondo blanco',
      '• Seguro médico con cobertura en España',
      'Qué papeles necesito para solicitar permiso de residencia por trabajo:',
      'Si buscas residencia por trabajo, los documentos permiso residencia incluyen:',
      '• Contrato de trabajo firmado por ambas partes',
      '• Autorización previa de residencia y trabajo (si aplica)',
      '• Certificado de empresa con datos del empleador',
      '• Vida laboral del empleador (si es empresa)',
      '• Títulos académicos o certificados profesionales (traducidos y apostillados)',
      '• Justificante de alta en la Seguridad Social',
      'Qué papeles necesito para solicitar permiso de residencia por familia:',
      'Para la residencia por familia, los papeles permiso residencia son:',
      '• Libro de familia o certificado de matrimonio',
      '• Documentación del familiar español o comunitario (DNI, pasaporte)',
      '• Certificado de empadronamiento conjunto',
      '• Justificante de recursos económicos del familiar',
      '• Seguro médico del familiar que incluye al solicitante',
      'Qué papeles necesito para solicitar permiso de residencia por arraigo:',
      'Los requisitos permiso residencia por arraigo incluyen:',
      '• Certificado de empadronamiento de al menos 3 años',
      '• Contrato de trabajo de al menos 6 meses o justificante de recursos propios',
      '• Informe de inserción social (expedido por el ayuntamiento)',
      '• Certificado de antecedentes penales de España',
      'Qué papeles necesito para solicitar permiso de residencia por estudios:',
      'Si solicitas residencia por estudios, la documentación permiso residencia requiere:',
      '• Matrícula o certificado de admisión en centro educativo reconocido',
      '• Justificante de recursos económicos suficientes',
      '• Seguro médico privado con cobertura completa',
      '• Certificado de no tener antecedentes penales',
      'Qué papeles necesito para solicitar permiso de residencia por inversión:',
      'Para residencia por inversión, los documentos permiso residencia son:',
      '• Certificado de inversión mínima de 500.000 euros en bienes inmuebles',
      '• Justificante de inversión en deuda pública o acciones (1 millón de euros)',
      '• Certificado de inversión empresarial (1 millón de euros)',
      '• Certificado de depósito bancario (1 millón de euros)',
      'Importante sobre los papeles para solicitar permiso de residencia:',
      'Todos los documentos expedidos en el extranjero deben estar traducidos al español por traductor jurado y apostillados según el Convenio de La Haya. Los documentos deben tener una antigüedad máxima de 3 meses en el momento de la solicitud. Asegúrate de que todos los papeles permiso residencia estén correctamente preparados para evitar retrasos en tu trámite.',
      'Dónde presentar los papeles para solicitar permiso de residencia:',
      'Los papeles para solicitar permiso de residencia se presentan en la Oficina de Extranjería de la provincia donde vayas a residir, o a través de la plataforma online del Ministerio de Inclusión. Algunas comunidades autónomas tienen competencias transferidas en materia de extranjería. Antes de presentar tu documentación permiso residencia, verifica que todos los requisitos permiso residencia estén cumplidos.',
    ],
    references: [
      {
        title: 'Ministerio de Inclusión - Documentación para solicitar residencia',
        url: 'https://www.inclusion.gob.es/',
      },
      {
        title: 'Formularios oficiales EX-00, EX-01, EX-02, EX-10',
        url: 'https://www.inclusion.gob.es/',
      },
      {
        title: 'Guía de traducción y apostilla de documentos',
        url: 'https://www.inclusion.gob.es/',
      },
    ],
  },
  'solicitar-permiso-residencia-espana-proceso-paso-paso-2025': {
    title: 'Solicitar permiso de residencia en España: Proceso paso a paso 2025',
    image: 'https://images.pexels.com/photos/29402986/pexels-photo-29402986.jpeg',
    date: '19 de octubre de 2025',
    author: 'Oficina de Extranjería',
    content: [
      'Solicitar permiso de residencia en España requiere seguir un proceso específico. Esta guía paso a paso te ayudará a entender cómo solicitar permiso de residencia correctamente. Si buscas información sobre cómo obtener permiso residencia, tramitar permiso residencia o el proceso permiso residencia completo, este artículo te guiará en cada etapa.',
      'Paso 1: Determinar el tipo de permiso de residencia',
      'Antes de solicitar permiso de residencia, identifica qué tipo necesitas. El proceso para obtener residencia España varía según el tipo:',
      '• Residencia temporal (inferior a 5 años)',
      '• Residencia permanente (superior a 5 años)',
      '• Residencia por trabajo',
      '• Residencia por familia',
      '• Residencia por estudios',
      '• Residencia por inversión (visado dorado)',
      'Paso 2: Reunir la documentación',
      'Para solicitar permiso de residencia necesitarás preparar todos los documentos requeridos según el tipo de autorización. Revisa la lista completa de documentación y asegúrate de que todos los documentos estén traducidos y apostillados si es necesario. La solicitud permiso residencia debe ir acompañada de toda la documentación requerida.',
      'Paso 3: Obtener cita previa',
      'Para solicitar permiso de residencia debes obtener cita previa en la Oficina de Extranjería correspondiente. Puedes hacerlo online a través de la página del Ministerio de Inclusión o por teléfono. Las citas suelen tener disponibilidad con varias semanas de antelación. Al tramitar permiso residencia, es importante reservar tu cita con tiempo suficiente.',
      'Paso 4: Pagar las tasas',
      'Antes de solicitar permiso de residencia, debes pagar la tasa correspondiente (modelo 790). El coste varía según el tipo de autorización, generalmente entre 10 y 200 euros. Guarda el justificante de pago, es obligatorio incluirlo en la solicitud. Este paso es esencial en el proceso permiso residencia.',
      'Paso 5: Presentar la solicitud',
      'El día de la cita, presenta tu solicitud para solicitar permiso de residencia con toda la documentación. El funcionario revisará que esté completa y te entregará un resguardo con el número de expediente. Este número es importante para hacer seguimiento de tu trámite. Al obtener residencia España, este resguardo es tu comprobante de que has iniciado el proceso.',
      'Paso 6: Esperar la resolución',
      'Tras solicitar permiso de residencia, el plazo de resolución es de 3 meses. Si transcurre este tiempo sin respuesta, se entiende que la solicitud ha sido denegada por silencio administrativo. Puedes consultar el estado de tu trámite online. Durante este período del proceso permiso residencia, es importante estar atento a cualquier comunicación oficial.',
      'Paso 7: Recoger la tarjeta de residencia',
      'Si tu solicitud para solicitar permiso de residencia es aprobada, recibirás una notificación para recoger tu tarjeta de residencia en la comisaría de policía correspondiente. Deberás presentarte con tu pasaporte y el resguardo de la solicitud. Una vez que obtengas tu tarjeta, habrás completado el proceso para obtener residencia España.',
      'Costes para solicitar permiso de residencia:',
      'Al tramitar permiso residencia, debes considerar estos costes:',
      '• Tasa de solicitud: 10-200 euros según tipo',
      '• Tasa de expedición de tarjeta: 15-20 euros',
      '• Traducciones juradas: 30-50 euros por documento',
      '• Apostillas: según el país de origen',
      '• Seguro médico: variable según la compañía',
      'Plazos importantes al solicitar permiso de residencia:',
      'En el proceso permiso residencia, estos son los plazos clave:',
      '• Presentación: antes de que expire tu visado o autorización actual',
      '• Resolución: máximo 3 meses desde la presentación',
      '• Recogida de tarjeta: 1 mes desde la notificación de aprobación',
      'Consejos para solicitar permiso de residencia:',
      'Para tener éxito al obtener residencia España, sigue estos consejos:',
      '• Inicia el proceso con suficiente antelación',
      '• Verifica que todos los documentos estén actualizados',
      '• Mantén copias de toda la documentación',
      '• Guarda todos los justificantes y recibos',
      '• Consulta regularmente el estado de tu expediente',
      'Si necesitas ayuda para solicitar permiso de residencia o tramitar permiso residencia, puedes contactar con gestorías especializadas o con las oficinas de atención al ciudadano del Ministerio de Inclusión. El proceso permiso residencia puede ser complejo, pero con la información correcta y la documentación adecuada, podrás obtener residencia España sin problemas.',
    ],
    references: [
      {
        title: 'Ministerio de Inclusión - Cómo solicitar permiso de residencia',
        url: 'https://www.inclusion.gob.es/',
      },
      {
        title: 'Oficina de Extranjería - Cita previa online',
        url: 'https://www.inclusion.gob.es/',
      },
      {
        title: 'Consulta de estado de expediente de extranjería',
        url: 'https://www.inclusion.gob.es/',
      },
    ],
  },
  'nuevas-citas-dni-4-0-madrid-barcelona': {
    title: 'Nuevas citas para DNI 4.0 en Madrid y Barcelona',
    image: 'https://preview.redd.it/spanish-filipino-passports-v0-8a8kz3xulbhe1.jpeg?width=1080&crop=smart&auto=webp&s=960aae1ecca9aceceb03c2bb918551d1e8540672',
    date: '16 de octubre de 2025',
    author: 'Ministerio del Interior',
    content: [
      'La Policía Nacional ha anunciado la apertura de turnos extraordinarios para agilizar la emisión del DNI electrónico 4.0 y pasaportes en Madrid y Barcelona, las capitales con mayor demanda de estos documentos. Si necesitas renovar DNI o sacar DNI nuevo, estos turnos facilitan el proceso de cita previa DNI.',
      'El nuevo DNI 4.0 incorpora mejoras en seguridad y funcionalidades digitales que facilitan los trámites online con la administración española. El DNI electrónico permite realizar gestiones digitales sin necesidad de desplazarte físicamente a las oficinas.',
      'Cómo solicitar cita para DNI 4.0:',
      'Para renovar DNI o sacar DNI nuevo, sigue estos pasos:',
      '• Accede a la página web de cita previa DNI de la Policía Nacional',
      '• Selecciona tu provincia (Madrid o Barcelona)',
      '• Elige el tipo de trámite: expedición o renovación de DNI',
      '• Selecciona una fecha y hora disponible',
      '• Confirma tu cita y acude con la documentación necesaria',
      'Documentación necesaria para DNI 4.0:',
      'Al renovar DNI o sacar DNI nuevo, necesitarás:',
      '• Certificado de empadronamiento actualizado',
      '• Fotografía reciente (si no se toma en el momento)',
      '• DNI anterior o certificado de nacimiento',
      '• Justificante de pago de tasas',
      'Los nuevos turnos extraordinarios están disponibles en horarios ampliados para facilitar a los ciudadanos la obtención de sus documentos de identidad. La cita previa DNI ahora tiene mayor disponibilidad en Madrid y Barcelona, reduciendo los tiempos de espera para renovar DNI o sacar DNI nuevo.',
      'Cómo obtener un pasaporte y sacar cita para pasaporte:',
      'Si necesitas obtener un pasaporte o sacar cita para pasaporte, el proceso es similar al del DNI. Para obtener pasaporte español, debes seguir los mismos pasos que para el DNI, pero seleccionando la opción de pasaporte en la cita previa.',
      'Cómo sacar el pasaporte:',
      'Para saber cómo sacar el pasaporte, sigue estos pasos:',
      '• Accede a la página para sacar cita para pasaporte de la Policía Nacional',
      '• Selecciona tu provincia',
      '• Elige el tipo de trámite: expedición o renovación',
      '• Selecciona fecha y hora disponible',
      '• Confirma tu cita para pasaporte',
      'Cómo sacar cita para pasaporte:',
      'Si te preguntas cómo sacar cita para pasaporte, el proceso es sencillo. Puedes sacar cita pasaporte online a través del portal de la Policía Nacional. También puedes solicitar cita para pasaporte por teléfono o en persona. La página para sacar cita para pasaporte está disponible 24/7.',
      'Cómo sacar mi pasaporte:',
      'Si necesitas saber cómo sacar mi pasaporte, el proceso incluye:',
      '• Obtener cita previa (sacar cita para pasaporte)',
      '• Reunir la documentación necesaria',
      '• Acudir a la cita con toda la documentación',
      '• Pagar las tasas correspondientes',
      '• Recoger el pasaporte cuando esté listo',
      'Requisitos para sacar pasaporte:',
      'Los requisitos para sacar pasaporte incluyen:',
      '• DNI en vigor o certificado de nacimiento',
      '• Certificado de empadronamiento',
      '• Fotografía reciente',
      '• Justificante de pago de tasas',
      '• Si es renovación, el pasaporte anterior',
      'Requisitos para sacar pasaporte por primera vez:',
      'Si vas a sacar pasaporte por primera vez, los requisitos para sacar pasaporte por primera vez son:',
      '• Certificado de nacimiento',
      '• DNI en vigor',
      '• Certificado de empadronamiento',
      '• Fotografía reciente',
      '• Justificante de pago de tasas',
      'Dónde puedo tramitar mi pasaporte:',
      'Si te preguntas dónde puedo tramitar mi pasaporte, puedes hacerlo en:',
      '• Comisarías de la Policía Nacional',
      '• Oficinas de expedición de documentos',
      '• A través del portal online (tramite para sacar pasaporte)',
      'Dónde puedo sacar mi pasaporte:',
      'Para saber dónde puedo sacar mi pasaporte, consulta las oficinas disponibles en tu provincia. También puedes preguntar dónde se saca el pasaporte en tu localidad. En general, dónde sacar el pasaporte es en las comisarías de la Policía Nacional o en las oficinas especializadas.',
      'Cómo sacar mi pasaporte por primera vez:',
      'Si necesitas saber cómo sacar mi pasaporte por primera vez, el proceso es:',
      '• Solicitar cita para sacar pasaporte',
      '• Reunir todos los requisitos para sacar pasaporte por primera vez',
      '• Acudir a la cita con la documentación',
      '• Esperar la expedición del documento',
      'Cómo sacar tu pasaporte:',
      'Para saber cómo sacar tu pasaporte, sigue el mismo proceso que para cualquier otro documento de identidad. Puedes consultar cómo sacar tu pasaporte por primera vez si es tu primera expedición, o cómo sacar cita para renovar pasaporte si necesitas renovarlo.',
      'Solicitar cita para pasaporte:',
      'Para solicitar cita para pasaporte, puedes hacerlo:',
      '• Online a través del portal de la Policía Nacional',
      '• Por teléfono en el número de atención al ciudadano',
      '• En persona en las oficinas',
      'También puedes solicitar cita para sacar pasaporte o solicitar cita pasaporte a través de estos mismos canales.',
      'Cómo sacar cita para renovar pasaporte:',
      'Si necesitas renovar tu pasaporte, el proceso de cómo sacar cita para renovar pasaporte es:',
      '• Accede al portal de citas',
      '• Selecciona "renovación de pasaporte"',
      '• Elige fecha y hora',
      '• Confirma tu cita',
      'También puedes sacar cita para renovacion de pasaporte o sacar cita para tramitar pasaporte si necesitas hacer otros trámites relacionados.',
      'Dónde sacar cita para pasaporte:',
      'Para saber dónde sacar cita para pasaporte, puedes hacerlo en:',
      '• Portal online de la Policía Nacional',
      '• Oficinas de atención al ciudadano',
      '• Por teléfono',
      'La página para sacar cita para pasaporte está disponible las 24 horas del día.',
      'Cómo puedo sacar mi pasaporte:',
      'Si te preguntas cómo puedo sacar mi pasaporte, el proceso completo incluye:',
      '• Obtener cita previa',
      '• Reunir documentación',
      '• Acudir a la cita',
      '• Pagar tasas',
      '• Recoger el documento',
      'También puedes consultar cómo puedo sacar mi pasaporte por primera vez si es tu primera vez, o cómo puedo sacar el pasaporte si necesitas información general.',
      'Cómo sacar un pasaporte por primera vez:',
      'Para saber cómo sacar un pasaporte por primera vez, necesitas:',
      '• Solicitar cita previa',
      '• Reunir los requisitos específicos para primera vez',
      '• Acudir con toda la documentación',
      '• Completar el proceso de expedición',
      'Cómo obtener mi pasaporte:',
      'Si necesitas saber cómo obtener mi pasaporte, el proceso es similar al de otros documentos. Puedes consultar cómo obtener mi pasaporte mexicano si eres de nacionalidad mexicana, o cómo obtener pasaporte en general.',
      'Requisitos para obtener el pasaporte:',
      'Los requisitos para obtener el pasaporte son los mismos que para sacarlo. Los requisitos para obtener pasaporte mexicano pueden variar si solicitas un pasaporte mexicano específicamente.',
      'Cómo tramitar un pasaporte:',
      'Para saber cómo tramitar un pasaporte, sigue estos pasos:',
      '• Solicita cita previa',
      '• Reune la documentación',
      '• Acude a la cita',
      '• Completa el trámite',
      'También puedes consultar cómo tramitar el pasaporte mexicano si necesitas información específica sobre ese tipo de pasaporte.',
      'Pasos para sacar el pasaporte:',
      'Los pasos para sacar el pasaporte son:',
      '• Solicitar cita previa',
      '• Preparar documentación',
      '• Acudir a la cita',
      '• Pagar tasas',
      '• Recoger el documento',
      'Pasos para tramitar pasaporte:',
      'Los pasos para tramitar pasaporte incluyen todos los anteriores, además de verificar que toda la documentación esté correcta antes de la cita.',
      'Dónde puedo sacar el pasaporte mexicano:',
      'Si necesitas saber dónde puedo sacar el pasaporte mexicano, debes acudir al consulado mexicano en España. También puedes consultar dónde puedo sacar el pasaporte el mismo día si necesitas urgencia, aunque esto depende de la disponibilidad.',
      'Cómo sacar el pasaporte mexicano:',
      'Para saber cómo sacar el pasaporte mexicano, debes:',
      '• Contactar con el consulado mexicano',
      '• Solicitar cita previa',
      '• Reunir la documentación requerida',
      '• Acudir a la cita',
      'También puedes consultar cómo sacar el pasaporte mexicano por primera vez si es tu primera expedición.',
      'Cómo obtener pasaporte mexicano:',
      'El proceso de cómo obtener pasaporte mexicano es similar, pero debe realizarse a través del consulado mexicano en lugar de la Policía Nacional española.',
      'Cómo solicitar pasaporte mexicano:',
      'Para saber cómo solicitar pasaporte mexicano, contacta con el consulado mexicano en tu ciudad. También puedes consultar cómo solicitar mi pasaporte en general para información sobre el proceso español.',
      'Requisitos para sacar pasaporte mexicano:',
      'Los requisitos para sacar pasaporte mexicano son diferentes a los del pasaporte español y deben consultarse directamente en el consulado mexicano.',
      'Dónde sacar el pasaporte mexicano:',
      'Para saber dónde sacar el pasaporte mexicano, debes acudir al consulado mexicano correspondiente a tu zona de residencia en España.',
      'Cómo sacar pasaporte italiano:',
      'Si necesitas saber cómo sacar pasaporte italiano, el proceso debe realizarse a través del consulado italiano en España, siguiendo los procedimientos establecidos por las autoridades italianas.',
      'Cómo sacar un pasaporte para estados unidos:',
      'Para saber cómo sacar un pasaporte para estados unidos, si eres ciudadano estadounidense, debes contactar con la embajada o consulado de Estados Unidos en España.',
      'Requisitos para sacar pasaporte para estados unidos:',
      'Los requisitos para sacar pasaporte para estados unidos deben consultarse directamente en la embajada o consulado estadounidense, ya que son diferentes a los requisitos españoles.',
      'Cómo pedir cita para DNI:',
      'El proceso de cómo pedir cita para DNI es similar al de pasaporte. Puedes hacerlo online, por teléfono o en persona en las oficinas correspondientes.',
      'Cómo renovar el carnet de identidad:',
      'Si necesitas saber cómo renovar el carnet de identidad (DNI), el proceso es el mismo que para renovar el DNI, solicitando cita previa y acudiendo con la documentación necesaria.',
      'Información adicional:',
      'Si quieres sacar mi pasaporte, recuerda que el proceso puede variar según si es primera vez o renovación. Para sacar mi pasaporte mexicano, debes acudir al consulado mexicano. Si necesitas información sobre dónde puedo tramitar mi pasaporte mexicano o cómo puedo tramitar mi pasaporte por primera vez, consulta las oficinas correspondientes según tu nacionalidad.',
    ],
    references: [
      {
        title: 'Policía Nacional - Cita previa DNI y Pasaporte',
        url: 'https://www.policia.es/',
      },
      {
        title: 'Ministerio del Interior - Información sobre DNI 4.0',
        url: 'https://www.interior.gob.es/',
      },
    ],
  },
  'dgt-amplia-examenes-practicos-andalucia': {
    title: 'La DGT amplía los exámenes prácticos en Andalucía',
    image: 'https://road-safety.transport.ec.europa.eu/sites/default/files/styles/oe_theme_medium_no_crop/public/2021-09/es-es4-recto-lr.jpg?itok=hgQQQzbb',
    date: '15 de octubre de 2025',
    author: 'DGT',
    content: [
      'La Dirección General de Tráfico (DGT) ha anunciado la incorporación de nuevos examinadores y horarios continuos para reducir el tiempo de espera en los exámenes prácticos de conducir en Andalucía. Si buscas sacar carnet conducir o obtener permiso conducir, esta medida te beneficiará directamente. Si necesitas información sobre conducir en el extranjero o cómo usar tu permiso de conducir española fuera de España, esta guía también te será útil.',
      'Esta medida afecta especialmente a las provincias de Sevilla y Málaga, donde la demanda de exámenes para obtener el permiso B ha experimentado un aumento significativo. Los tiempos de espera para sacar carnet conducir se han reducido considerablemente. Si planeas conducir en el extranjero, es importante que obtengas tu permiso de conducir española con suficiente antelación.',
      'Mejoras implementadas:',
      'Para facilitar el proceso de obtener permiso conducir, se han implementado:',
      '• Incorporación de 15 nuevos examinadores en Andalucía',
      '• Horarios continuos de 8:00 a 20:00 horas',
      '• Ampliación de días hábiles para exámenes',
      '• Sistema de citas online mejorado',
      'Beneficios para los aspirantes:',
      'Si quieres sacar carnet conducir, ahora disfrutarás de:',
      '• Reducción del tiempo de espera de 3-4 meses a 4-6 semanas',
      '• Mayor disponibilidad de horarios',
      '• Posibilidad de elegir centro de examen más cercano',
      'Conducir en el extranjero con permiso de conducir española:',
      'Si planeas conducir en el extranjero, tu permiso de conducir española es válido en la mayoría de países de la Unión Europea y en muchos otros países del mundo. Para conducir en el extranjero, verifica los requisitos específicos del país de destino. Algunos países requieren una traducción del permiso de conducir española o una licencia internacional de conducir. La licencia internacional para conducir es un documento complementario que facilita el uso de tu carnet de conducir en el extranjero. Si necesitas una licencia internacional de manejo o carnet de conducir internacional, puedes solicitarla en la DGT antes de viajar.',
      'Tipos de licencia de conducir y carnet de conducir:',
      'En España, existen diferentes tipos de licencia de conducir según el vehículo que quieras conducir. El carnet de conducir se clasifica en varias categorías: licencia clase A (motos), licencia clase B (coches), licencia clase C (camiones), licencia clase D (autobuses), y licencia clase A2 (motos de media cilindrada). Si buscas sacar licencia de conducir o sacar carnet de conducir, debes conocer los requisitos para sacar licencia de conducir según el tipo que necesites.',
      'Licencia de moto y carnet moto:',
      'Para obtener una licencia de moto o carnet moto a, necesitarás aprobar tanto el examen teórico como el práctico. El carnet a2 moto permite conducir motocicletas de hasta 35kW. Si buscas un pase de moto o pase para moto, el proceso es similar. El precio carnet de conducir varía según el tipo: el carnet a1 precio es diferente al carnet moto 125 o carnet ciclomotor. Para sacar licencia de moto, debes cumplir con los requisitos específicos y aprobar los exámenes correspondientes.',
      'Licencia internacional y carnet internacional:',
      'Si necesitas una licencia internacional de conducir o carnet de conducir internacional, puedes solicitarla en la DGT. La licencia internacional para conducir es válida en la mayoría de países y facilita conducir en el extranjero. Existen diferentes tipos como licencia internacional mexicana, licencia internacional venezolana, o licencia conducir internacional según el país de origen. El carnet internacional complementa tu licencia de conducir y es especialmente útil para viajar.',
      'Exámenes para licencia de conducir:',
      'Para obtener tu licencia de conducir, debes aprobar los exámenes para licencia de conducir. Esto incluye el teórico para licencia de conducir (teorico de licencia de conducir) y el práctico. Los exámenes médicos para licencia son obligatorios y deben realizarse en centros autorizados. Los exámenes médicos licencia de conducción verifican que estás en condiciones de conducir. También existen exámenes de conducir específicos según el tipo de licencia que busques.',
      'Clases de licencia de conducir:',
      'Las clases de licencia de conducir en España incluyen: licencia clase A (motos), licencia clase B (coches y conductor clase b), licencia clase C (camiones y licencia para manejar camiones), licencia clase D (autobuses), licencia clase A2 (motos medias), licencia clase A1 (motos pequeñas), licencia clase B1, licencia clase AM (ciclomotores), y licencia clase C1. Cada tipo de licencia de conducir clase tiene requisitos específicos. Si necesitas una licencia para moto o licencia para motocicleta, deberás obtener la clase correspondiente.',
      'Carnet de conducir DGT:',
      'El DGT carnet de conducir es el documento oficial que acredita tu capacidad para conducir. Puedes obtener un carnet de conducir digital que tiene la misma validez que el físico. Si tu carnet conducir caducado necesita renovación, debes iniciar el proceso con tiempo. El precio carnet de conducir incluye las tasas de examen y expedición. Para tramitar licencia de conducir, debes seguir el proceso establecido por la DGT.',
      'Información sobre conducir en inglés:',
      'Si necesitas información sobre conducir en inglés o sobre cómo usar tu permiso de conducir española en países de habla inglesa, es importante conocer las regulaciones locales. Para conducir en el extranjero, especialmente en países donde se habla inglés, puede ser necesario obtener una traducción oficial de tu permiso de conducir española o un permiso internacional de conducir. Si tienes una licencia de conducir estados unidos o necesitas información sobre DMV licencia de conducir, consulta los requisitos específicos del país.',
      'Requisitos y precios:',
      'Los requisitos para licencia de conducir incluyen edad mínima, aprobar exámenes teóricos y prácticos, y exámenes médicos. El precio licencia de conducción varía según el tipo: licencia de conducción precio, precio carnet c, precio carnet de conducir, licencia de moto precio. Para sacar licencia de conduccion, debes cumplir con todos los requisitos y pagar las tasas correspondientes. El teorico de manejo y teorico de conducir son parte esencial del proceso.',
      'Carnet específicos:',
      'Existen diferentes tipos de carnet según el vehículo: carnet de coche (clase B), carnet de conducir moto (clase A, A1, A2), carnet de ciclomotor (clase AM), carnet e (remolques), carnet b96 (remolques ligeros), carnet de conducir d (autobuses), carnet coche automatico (solo vehículos automáticos). El carnet a2 requisitos incluyen edad mínima y aprobar exámenes específicos. El carnet a2 cilindrada permite conducir motos de hasta 35kW.',
      'Otros tipos de licencia:',
      'También existen licencia profesional (para transporte profesional), licencia de manejo (término usado en algunos países), licencia para camiones (clase C), licencia para conducir (término general). Si necesitas un pase de conduccion, pase para carro, pase de carro y moto, o pase carro y moto, estos son términos coloquiales para referirse a la licencia de conducir en algunos países latinoamericanos.',
      'Cómo solicitar cita para examen práctico:',
      'Para obtener permiso conducir, sigue estos pasos:',
      '• Accede al portal de la DGT',
      '• Selecciona tu autoescuela y tipo de permiso',
      '• Elige fecha y hora disponible',
      '• Confirma tu cita',
      'Esta iniciativa forma parte del plan de modernización de la DGT para mejorar los servicios a los ciudadanos y reducir los tiempos de espera en los trámites relacionados con permisos de conducir. Si estás pensando en sacar carnet conducir, ahora es un buen momento gracias a estas mejoras que facilitan obtener permiso conducir. Recuerda que una vez tengas tu permiso de conducir española, podrás conducir en el extranjero en la mayoría de países, aunque siempre es recomendable verificar los requisitos específicos antes de viajar.',
    ],
    references: [
      {
        title: 'DGT - Información sobre exámenes de conducir',
        url: 'https://www.dgt.es/',
      },
      {
        title: 'DGT - Cita previa para exámenes',
        url: 'https://www.dgt.es/',
      },
    ],
  },
  'residencias-profesionales-digitales-valencia': {
    title: 'Residencias para profesionales digitales en Valencia',
    image: 'https://images.pexels.com/photos/45113/pexels-photo-45113.jpeg',
    date: '14 de octubre de 2025',
    author: 'Gobierno de España',
    content: [
      'La Oficina de Extranjería de Valencia ha estrenado un canal prioritario para visados de teletrabajo y emprendedores que acrediten inversión en España. Si buscas visado nómada digital o residencia nómada digital, este nuevo canal te facilitará el proceso.',
      'Esta iniciativa busca atraer talento digital internacional y facilitar la instalación de profesionales que trabajen de forma remota para empresas fuera de España. El visado teletrabajo España está diseñado específicamente para este perfil de trabajadores.',
      'Requisitos para residencia de profesional digital:',
      'Para obtener el visado nómada digital o residencia nómada digital necesitarás:',
      '• Contrato de trabajo con empresa extranjera o ser trabajador autónomo',
      '• Justificante de ingresos mínimos de 2.000 euros mensuales',
      '• Seguro médico privado con cobertura en España',
      '• Certificado de no tener antecedentes penales',
      'Requisitos para residencia por inversión (emprendedores):',
      'Si buscas el visado teletrabajo España por inversión, necesitarás:',
      '• Plan de negocio viable',
      '• Inversión mínima de 50.000 euros',
      '• Creación de empleo o aportación tecnológica',
      '• Certificado de inversión',
      'Ventajas del canal prioritario:',
      'El visado nómada digital y residencia nómada digital ofrecen:',
      '• Procesamiento acelerado de solicitudes (15-20 días)',
      '• Asesoramiento personalizado',
      '• Tramitación simplificada',
      '• Soporte en inglés y español',
      'Esta medida posiciona a Valencia como un hub atractivo para nómadas digitales y emprendedores internacionales. Si estás interesado en el visado teletrabajo España, este canal prioritario te ayudará a obtener tu residencia nómada digital de forma más rápida y eficiente.',
    ],
    references: [
      {
        title: 'Oficina de Extranjería Valencia - Visados para profesionales digitales',
        url: 'https://www.inclusion.gob.es/',
      },
      {
        title: 'Ministerio de Inclusión - Residencia por inversión',
        url: 'https://www.inclusion.gob.es/',
      },
    ],
  },
  'nie-temporal-renovar-linea': {
    title: 'El NIE temporal se podrá renovar en línea',
    image: 'https://images.pexels.com/photos/4922080/pexels-photo-4922080.jpeg',
    date: '13 de octubre de 2025',
    author: 'Policía Nacional',
    content: [
      'La Policía Nacional ha implementado un nuevo formulario telemático que permitirá prorrogar el NIE temporal de estudiantes y técnicos desplazados sin necesidad de acudir físicamente a la comisaría. Si necesitas renovar NIE o sacar NIE, este nuevo sistema te facilitará el proceso.',
      'Esta medida digitaliza un trámite que anteriormente requería presencia física y reduce significativamente los tiempos de espera. Ahora puedes renovar NIE desde casa, sin necesidad de cita previa para NIE en comisaría.',
      'Quién puede renovar NIE temporal en línea:',
      'El proceso para renovar NIE online está disponible para:',
      '• Estudiantes con NIE temporal por estudios',
      '• Técnicos desplazados con NIE temporal',
      '• Investigadores con autorización temporal',
      'Requisitos para renovación online:',
      'Para renovar NIE online necesitarás:',
      '• NIE temporal vigente o próximo a expirar',
      '• Documentación digitalizada (pasaporte, matrícula, contrato)',
      '• Pago de tasas online',
      '• Certificado digital o DNI electrónico',
      'Proceso de renovación:',
      'Para renovar NIE o sacar NIE, sigue estos pasos:',
      '• Accede al portal de la Policía Nacional',
      '• Completa el formulario telemático',
      '• Sube la documentación requerida',
      '• Realiza el pago de tasas',
      '• Recibe la resolución por correo electrónico',
      'Ventajas del nuevo sistema:',
      'Al renovar NIE online disfrutarás de:',
      '• Sin necesidad de cita previa NIE en comisaría',
      '• Tramitación 24/7',
      '• Reducción de tiempos de espera',
      '• Menor carga administrativa',
      'Esta modernización forma parte del plan de digitalización de la administración pública española. Si necesitas renovar NIE o sacar NIE, este nuevo sistema te ahorrará tiempo y desplazamientos. La cita previa NIE ya no es necesaria para renovaciones online.',
    ],
    references: [
      {
        title: 'Policía Nacional - Renovación NIE online',
        url: 'https://www.policia.es/',
      },
      {
        title: 'Portal de trámites electrónicos',
        url: 'https://www.policia.es/',
      },
    ],
  },
  'cataluna-padron-digital-tramites-consulares': {
    title: 'Cataluña adapta el padrón digital para trámites consulares',
    image: 'https://images.pexels.com/photos/29402986/pexels-photo-29402986.jpeg',
    date: '11 de octubre de 2025',
    author: 'Generalitat de Catalunya',
    content: [
      'Los ayuntamientos metropolitanos de Cataluña facilitarán certificados electrónicos válidos ante consulados españoles y centros de expedición de pasaporte. Si necesitas certificado empadronamiento o certificado padrón, ahora puedes obtenerlos de forma digital.',
      'Esta iniciativa mejora la experiencia de los ciudadanos españoles residentes en el extranjero que necesitan realizar trámites consulares. El certificado empadronamiento digital tiene la misma validez que el documento físico.',
      'Certificados disponibles digitalmente:',
      'Puedes obtener estos certificados de forma digital:',
      '• Certificado de empadronamiento (certificado padrón)',
      '• Certificado de residencia',
      '• Certificado de convivencia',
      '• Certificado de soltería',
      'Ventajas del padrón digital:',
      'El certificado empadronamiento digital ofrece:',
      '• Acceso 24/7 desde cualquier lugar',
      '• Validez inmediata',
      '• Sin necesidad de desplazamiento',
      '• Ahorro de tiempo y costes',
      'Cómo obtener certificados digitales:',
      'Para obtener tu certificado padrón o certificado empadronamiento digital:',
      '• Accede al portal de tu ayuntamiento',
      '• Identifícate con certificado digital o DNI electrónico',
      '• Solicita el certificado necesario',
      '• Descarga el documento firmado digitalmente',
      'Validez internacional:',
      'Los certificados digitales emitidos por ayuntamientos catalanes son válidos ante todos los consulados españoles y organismos oficiales que requieran documentación de residencia. El certificado empadronamiento digital tiene plena validez legal, igual que el certificado padrón físico.',
      'Esta medida se enmarca en el proceso de digitalización de la administración pública catalana y mejora los servicios a los ciudadanos. Si necesitas un certificado padrón o certificado empadronamiento, ahora puedes obtenerlo de forma rápida y sencilla desde casa.',
    ],
    references: [
      {
        title: 'Generalitat de Catalunya - Trámites digitales',
        url: 'https://web.gencat.cat/',
      },
      {
        title: 'Portal de certificados electrónicos',
        url: 'https://web.gencat.cat/',
      },
    ],
  },
};

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = blogPosts[slug];

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">Artículo no encontrado</h1>
          <Link href="/">
            <Button>Volver al inicio</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="min-h-screen bg-white">
      <div className="mx-auto max-w-4xl px-4 py-12">
        <Link href="/#noticias" className="text-teal-600 hover:text-teal-700 mb-6 inline-block">
          ← Volver a noticias
        </Link>

        <header className="mb-8">
          <div className="flex items-center gap-2 text-sm text-zinc-600 mb-4">
            <span>{post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-zinc-900 mb-6">
            {post.title}
          </h1>
          <div className="relative aspect-video overflow-hidden rounded-xl mb-8">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              unoptimized
            />
          </div>
        </header>

        <div className="prose prose-lg max-w-none">
          {post.content.map((paragraph, index) => {
            if (paragraph.startsWith('•')) {
              return (
                <p key={index} className="text-zinc-700 mb-4 ml-4">
                  {paragraph}
                </p>
              );
            }
            if (paragraph.match(/^[A-Z][^:]+:$/)) {
              return (
                <h2 key={index} className="text-2xl font-semibold text-zinc-900 mt-8 mb-4">
                  {paragraph}
                </h2>
              );
            }
            return (
              <p key={index} className="text-zinc-700 mb-6 leading-relaxed text-lg">
                {paragraph}
              </p>
            );
          })}
        </div>

        {post.references && post.references.length > 0 && (
          <Card className="mt-12 bg-zinc-50">
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold text-zinc-900 mb-4">
                Referencias y enlaces útiles
              </h2>
              <ul className="space-y-2">
                {post.references.map((ref, index) => (
                  <li key={index}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-teal-600 hover:text-teal-700 underline text-sm"
                    >
                      {ref.title}
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        <div className="mt-12 pt-8 border-t border-zinc-200">
          <Link href="/#pedidos">
            <Button size="lg" className="w-full md:w-auto">
              Solicitar asesoramiento para tu trámite
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

