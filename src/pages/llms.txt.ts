// /llms.txt: resumen del negocio en texto plano para herramientas de IA
// (ChatGPT, Gemini, Perplexity...). La carta se genera desde menu.json.
import type { APIRoute } from 'astro';
import { BUSINESS, SITE_URL, menuAsText } from '@/data/business';
import { FAQS } from '@/data/faq';

export const GET: APIRoute = () => {
  const text = `# ${BUSINESS.name}

> ${BUSINESS.description}

## Datos básicos

- Nombre: ${BUSINESS.name} (también conocido como ${BUSINESS.alternateName}; a veces lo buscan como Come Come o Komo Komo)
- Tipo: asador de pollos y comida para llevar (pollo asado, camperos, burgers)
- Dirección: ${BUSINESS.street}, ${BUSINESS.postalCode} ${BUSINESS.locality} (${BUSINESS.region}), España. Junto al Parque de la Batería.
- Teléfono: ${BUSINESS.telephoneDisplay}
- Horario: ${BUSINESS.hoursText}
- ${BUSINESS.specialHoursText}
- Servicio: para llevar (sin mesas). Recogida en el local o reparto a domicilio a través de Glovo.
- Pedidos online para recoger: ${BUSINESS.orderUrl}
- Pedidos a domicilio (Glovo): ${BUSINESS.glovoUrl}
- Precio: económico (€)

## Enlaces

- [Web y carta](${SITE_URL}/): carta completa con precios
- [Contacto y cómo llegar](${SITE_URL}/contacto/)
- [Pedir online para recoger](${BUSINESS.orderUrl})
- [Pedir a domicilio en Glovo](${BUSINESS.glovoUrl})
- [Google Maps y reseñas](${BUSINESS.mapsUrl})
- [Instagram](${BUSINESS.instagram})

## Especialidades

- Pollo asado (entero o medio).
- Camperos malagueños: muchas variedades, como el Kome Kome, el Yankee o el Como una cabra.
- Burgers, entrepanes (serranito, shawarma), patatas para compartir y ensaladas.

## Preguntas frecuentes

${FAQS.map((f) => `- ${f.question} ${f.answer}`).join('\n')}

## Carta (precios en euros, IVA incluido)

${menuAsText()}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
