// Preguntas frecuentes. Se muestran al final de la portada y se publican
// como datos estructurados (FAQPage) para Google y las herramientas de IA.
// Para cambiar una respuesta, edítala aquí: el texto visible y los datos
// estructurados salen de este mismo archivo.
import rawMenu from '@/data/menu.json';
import { BUSINESS } from '@/data/business';

const camperos = (rawMenu as Record<string, { items: unknown[] }>)['Nuestros camperos']?.items.length ?? 0;

export type Faq = {
  question: string;
  /** Texto plano (para Google y las IA). */
  answer: string;
  /** Versión HTML opcional para la web, con enlaces. Si no hay, se usa `answer`. */
  answerHtml?: string;
};

export const FAQS: Faq[] = [
  {
    question: '¿Hacéis reparto a domicilio?',
    answer:
      'No, de momento solo trabajamos para recoger en el local. Puedes hacer tu pedido online y pasar a recogerlo, o llamarnos por teléfono.',
    answerHtml: `No, de momento solo trabajamos para recoger en el local. Puedes <a href="${BUSINESS.orderUrl}" target="_blank" rel="noopener">hacer tu pedido online</a> y pasar a recogerlo, o llamarnos al <a href="tel:${BUSINESS.telephone}">${BUSINESS.telephoneDisplay}</a>.`,
  },
  {
    question: '¿Se puede reservar el pollo asado?',
    answer: `Sí, y los fines de semana y festivos te recomendamos reservarlo. Las reservas de pollo asado se hacen siempre por teléfono, al ${BUSINESS.telephoneDisplay}.`,
    answerHtml: `Sí, y los fines de semana y festivos te recomendamos reservarlo. Las reservas de pollo asado se hacen siempre por teléfono, al <a href="tel:${BUSINESS.telephone}">${BUSINESS.telephoneDisplay}</a>.`,
  },
  {
    question: '¿Cuál es vuestro horario?',
    answer: BUSINESS.hoursText,
  },
  {
    question: '¿Dónde estáis y hay sitio para aparcar?',
    answer: `Estamos en ${BUSINESS.street}, en ${BUSINESS.locality}, junto al Parque de la Batería. En la zona hay aparcamiento gratuito en la calle y normalmente suele haber sitio.`,
    answerHtml: `Estamos en ${BUSINESS.street}, en ${BUSINESS.locality}, junto al Parque de la Batería (<a href="${BUSINESS.mapsUrl}" target="_blank" rel="noopener">ver en Google Maps</a>). En la zona hay aparcamiento gratuito en la calle y normalmente suele haber sitio.`,
  },
  {
    question: '¿Se puede comer en el local?',
    answer: 'Actualmente somos un local solo de recogida: todo es para llevar.',
  },
  {
    question: '¿Qué formas de pago aceptáis?',
    answer: 'Puedes pagar en efectivo o con tarjeta.',
  },
  {
    question: '¿Tenéis opciones sin gluten o para alérgicos?',
    answer: `Para cualquier alergia, intolerancia o duda sobre ingredientes, llámanos al ${BUSINESS.telephoneDisplay} y te informamos de qué platos puedes tomar.`,
    answerHtml: `Para cualquier alergia, intolerancia o duda sobre ingredientes, llámanos al <a href="tel:${BUSINESS.telephone}">${BUSINESS.telephoneDisplay}</a> y te informamos de qué platos puedes tomar.`,
  },
  {
    question: '¿Qué es un campero?',
    answer: `El campero es un bocadillo típico de Málaga, hecho con pan redondo tostado a la plancha y bien cargado. El clásico lleva jamón york, queso, lechuga, tomate, cebolla y mayonesa. En Kome Kome tenemos ${camperos} variedades, desde el clásico mixto hasta camperos con pollo asado de la casa.`,
    answerHtml: `El campero es un bocadillo típico de Málaga, hecho con pan redondo tostado a la plancha y bien cargado. El clásico lleva jamón york, queso, lechuga, tomate, cebolla y mayonesa. En Kome Kome tenemos <a href="/#nuestros-camperos">${camperos} variedades</a>, desde el clásico mixto hasta camperos con pollo asado de la casa.`,
  },
  {
    question: '¿Desde cuándo estáis en Torremolinos?',
    answer: 'Llevamos más de 20 años asando pollos en Torremolinos.',
  },
];

/** Datos estructurados schema.org/FAQPage. */
export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}
