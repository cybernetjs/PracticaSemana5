/**
 * AttackFlow - Visualiza el flujo de un ataque CSRF paso a paso
 *
 * @param {Object}   props
 * @param {Array}    props.steps    - Lista de pasos del ataque
 * @param {React.ReactNode} props.children - Descripción adicional (patrón children)
 */

const containerStyle = {
  background: 'var(--color-surface)',
  border: '1px solid var(--color-border)',
  borderRadius: '8px',
  padding: '1.5rem',
  position: 'relative',
  overflow: 'hidden',
}

const titleStyle = {
  fontFamily: 'var(--font-display)',
  fontSize: '0.8rem',
  fontWeight: '700',
  color: 'var(--color-accent)',
  textTransform: 'uppercase',
  letterSpacing: '0.15em',
  marginBottom: '1.25rem',
}

const stepStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '1rem',
  marginBottom: '1rem',
  padding: '0.75rem',
  background: 'var(--color-surface-2)',
  borderRadius: '6px',
  borderLeft: '3px solid var(--color-accent-2)',
  animation: 'fadeInUp 0.4s ease both',
}

const stepNumStyle = {
  fontFamily: 'var(--font-mono)',
  fontSize: '0.75rem',
  color: 'var(--color-accent-2)',
  background: 'rgba(255,68,68,0.1)',
  border: '1px solid var(--color-accent-2)',
  borderRadius: '4px',
  padding: '2px 8px',
  whiteSpace: 'nowrap',
  flexShrink: 0,
}

const stepTextStyle = {
  fontFamily: 'var(--font-body)',
  fontSize: '0.9rem',
  color: 'var(--color-text)',
  lineHeight: '1.5',
}

const actorStyle = {
  display: 'inline-block',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.75rem',
  color: 'var(--color-warning)',
  background: 'rgba(255,165,0,0.1)',
  borderRadius: '3px',
  padding: '1px 6px',
  marginRight: '6px',
}

/**
 * AttackFlow: composición vs herencia
 * Recibe steps como prop (flujo unidireccional)
 * Recibe children para contenido adicional flexible
 */
export default function AttackFlow({ steps, children }) {
  return (
    <div style={containerStyle}>
      <div style={titleStyle}>⚡ Flujo del Ataque CSRF</div>

      {steps.map((step, index) => (
        <div
          key={step.id}
          style={{ ...stepStyle, animationDelay: `${index * 80}ms` }}
        >
          <span style={stepNumStyle}>PASO {step.id}</span>
          <div style={stepTextStyle}>
            {step.actor && <span style={actorStyle}>{step.actor}</span>}
            {step.description}
          </div>
        </div>
      ))}

      {children && (
        <div style={{
          marginTop: '1rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--color-border)',
          fontSize: '0.85rem',
          color: 'var(--color-text-dim)',
          fontFamily: 'var(--font-mono)',
        }}>
          {children}
        </div>
      )}
    </div>
  )
}