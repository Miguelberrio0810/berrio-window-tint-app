import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

// Plantilla de Resend con la confirmación para el cliente.
// Debe estar publicada en Resend. Aquí va su ID o su alias.
const CONFIRMATION_TEMPLATE = 'quoteberriowindowtint'

const BUSINESS_EMAIL = 'BerrioWindowtintautoservice@gmail.com'
const FROM = 'Berrío Window Tint <info@berriowindowtint.com>'

const FILM_NAMES: Record<string, string> = {
  Ceramico: 'Nano Ceramic',
  Nanocarbon: 'Nano Carbon',
}

// Evita que el texto escrito en el formulario se convierta en HTML dentro del correo
function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Resend solo acepta texto de hasta 2000 caracteres; si falta el dato pone "—"
function v(value: unknown): string {
  const text = esc(Array.isArray(value) ? value.join(', ') : value).trim()
  return text ? text.slice(0, 2000) : '—'
}

async function sendEmail(payload: Record<string, unknown>) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  })
  const data = await res.json()
  return { ok: res.ok, data }
}

serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  }

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const {
    nombre, apellido, email, telefono, tipo_servicio, servicios,
    año_vehiculo, marca_vehiculo, modelo_vehiculo, tipo_lamina,
    porcentaje_polarizado, metodo_contacto, notas
  } = await req.json()

  // 1. Aviso al negocio (igual que antes)
  const aviso = await sendEmail({
    from: FROM,
    to: [BUSINESS_EMAIL],
    reply_to: email,
    subject: `Nueva cotización de ${nombre} ${apellido}`,
    html: `
      <h2>Nueva cotización recibida 🚗</h2>
      <p><strong>Nombre:</strong> ${esc(nombre)} ${esc(apellido)}</p>
      <p><strong>Email:</strong> ${esc(email)}</p>
      <p><strong>Teléfono:</strong> ${esc(telefono)}</p>
      <p><strong>Servicio:</strong> ${esc(tipo_servicio)}</p>
      <p><strong>Tipo de Servicios:</strong> ${esc(servicios)}</p>
      <p><strong>Año del vehículo:</strong> ${esc(año_vehiculo)}</p>
      <p><strong>Marca del vehículo:</strong> ${esc(marca_vehiculo)}</p>
      <p><strong>Modelo del vehículo:</strong> ${esc(modelo_vehiculo)}</p>
      <p><strong>Notas:</strong> ${esc(notas)}</p>
    `
  })

  // 2. Confirmación al cliente con la plantilla de Resend.
  //    Si falla, no afecta al aviso del negocio.
  let confirmacion: unknown = null
  const emailValido = typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  if (emailValido) {
    try {
      confirmacion = await sendEmail({
        from: FROM,
        to: [email],
        reply_to: BUSINESS_EMAIL,
        subject: 'Recibimos tu solicitud de cotización · Berrío Window Tint',
        template: {
          id: CONFIRMATION_TEMPLATE,
          variables: {
            first_name: v(nombre),
            service_type: v(tipo_servicio),
            vehicle_year: v(año_vehiculo),
            vehicle_make: v(marca_vehiculo),
            vehicle_model: v(modelo_vehiculo),
            windows: v(servicios),
            film_type: v(FILM_NAMES[tipo_lamina] ?? tipo_lamina),
            tint_level: v(porcentaje_polarizado),
            contact_method: v(metodo_contacto),
          }
        }
      })
    } catch (err) {
      confirmacion = { ok: false, error: String(err) }
    }
  }

  return new Response(JSON.stringify({ aviso, confirmacion }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  })
})
