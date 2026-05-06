import Dashboard from '@componentes/Dashboard.jsx'

const METRICS_DATA = [
  {
    id: 'prevalence',
    title: 'Prevalencia en Apps Web',
    value: '35%',
    icon: '',
    badge: 'ESTADÍSTICA',
    variant: 'danger',
    detail: 'De aplicaciones web sin protección CSRF adecuada según OWASP 2023',
  },
  {
    id: 'vectors',
    title: 'Vectores de Ataque',
    value: '4',
    icon: '',
    badge: 'VECTORES',
    variant: undefined,
    detail: 'IMG tags · Forms ocultos · XMLHttpRequest · Fetch API maliciosa',
  },
  {
    id: 'mitigations',
    title: 'Controles de Mitigación',
    value: '6',
    icon: '',
    badge: 'DEFENSAS',
    variant: 'success',
    detail: 'CSRF Token · SameSite · CORS · Double Submit · Origin · Custom Headers',
  },
  {
    id: 'impact',
    title: 'Severidad CVSS',
    value: '8.8',
    icon: '',
    badge: 'RIESGO ALTO',
    variant: 'warning',
    detail: 'Score CVSS v3.1 para CSRF sin autenticación secundaria (CWE-352)',
  },
]

const ATTACK_STEPS = [
  {
    id: '01',
    actor: 'VÍCTIMA',
    description: 'Inicia sesión en banco.com. El servidor emite una cookie de sesión válida.',
  },
  {
    id: '02',
    actor: 'ATACANTE',
    description: 'Crea una página maliciosa con un formulario oculto o etiqueta <img> que apunta a banco.com/transferir.',
  },
  {
    id: '03',
    actor: 'ATACANTE',
    description: 'Engaña a la víctima para que visite la página maliciosa (phishing, foros, email).',
  },
  {
    id: '04',
    actor: 'NAVEGADOR',
    description: 'El navegador de la víctima envía automáticamente la cookie de sesión con la solicitud forjada.',
  },
  {
    id: '05',
    actor: 'SERVIDOR',
    description: 'banco.com recibe la solicitud con cookie válida y la procesa como si fuera legítima. ¡Transferencia ejecutada!',
  },
]

const MITIGATIONS_DATA = [
  {
    id: 'csrf-token',
    title: 'CSRF Token',
    icon: '🔑',
    level: 'high',
    description: 'Generar un token aleatorio único por sesión. El servidor verifica que el token en el formulario coincida con el de la sesión. El atacante no puede conocer este valor.',
    code: `const csrf = require('csurf')
app.use(csrf({ cookie: true }))

<input type="hidden" name="_csrf" value="<%= csrfToken() %>">`,
    note: '✔ Estándar de oro. Implementar en TODOS los formularios que modifiquen estado.',
  },
  {
    id: 'samesite',
    title: 'SameSite Cookie',
    icon: '🍪',
    level: 'high',
    description: 'Atributo de cookie que controla cuándo se envía en solicitudes cross-site. "Strict" bloquea completamente; "Lax" permite GET seguros pero bloquea POST.',
    code: `Set-Cookie: sessionId=abc123;
  HttpOnly;
  Secure;
  SameSite=Strict;
  Path=/`,
    note: '✔ Soporte moderno en todos los navegadores. Combinar con CSRF Token.',
  },
  {
    id: 'origin-header',
    title: 'Verificación Origin/Referer',
    icon: '🔍',
    level: 'medium',
    description: 'El servidor verifica que el header Origin o Referer de la solicitud provenga del mismo dominio. Si el origen no coincide, rechaza la solicitud.',
    code: `app.use((req, res, next) => {
  const origin = req.headers.origin
  if (origin !== 'https://tuapp.com') {
    return res.status(403).json({ error: 'CSRF detectado' })
  }
  next()
})`,
    note: '⚠ No siempre confiable solo; algunos proxies eliminan Referer. Usar como capa adicional.',
  },
  {
    id: 'double-submit',
    title: 'Double Submit Cookie',
    icon: '🔄',
    level: 'medium',
    description: 'Enviar el token CSRF tanto en una cookie como en un parámetro de la solicitud. El servidor verifica que ambos valores coincidan, sin necesidad de estado en servidor.',
    code: `const token = getCookie('csrf-token')
fetch('/api/transfer', {
  method: 'POST',
  headers: { 'X-CSRF-Token': token },
  credentials: 'include'
})`,
    note: '✔ Útil para APIs stateless. Popular en SPAs con tokens JWT.',
  },
  {
    id: 'custom-header',
    title: 'Custom Request Header',
    icon: '📋',
    level: 'high',
    description: 'Requerir un header personalizado (X-Requested-With: XMLHttpRequest). Los formularios HTML estándar no pueden enviar headers personalizados, por lo que el atacante no puede falsificarlo.',
    code: `axios.defaults.headers.common[
  'X-Requested-With'
] = 'XMLHttpRequest'`,
    note: '✔ Efectivo para APIs JSON. No aplica a formularios HTML tradicionales.',
  },
  {
    id: 'reauthentication',
    title: 'Re-autenticación',
    icon: '🔐',
    level: 'high',
    description: 'Para acciones críticas (transferencias, cambio de contraseña), solicitar confirmación de credenciales o segundo factor (2FA/TOTP). El atacante no puede proveer las credenciales.',
    code: `POST /api/delete-account
{
  "password": "...",
  "totp_code": "123456",
  "csrf_token": "abc..."
}`,
    note: '✔ Máxima seguridad para operaciones destructivas. Combinar con CSRF Token.',
  },
]

export default function App() {
  return (
    <Dashboard
      metrics={METRICS_DATA}
      attackSteps={ATTACK_STEPS}
      mitigations={MITIGATIONS_DATA}
    />
  )
}