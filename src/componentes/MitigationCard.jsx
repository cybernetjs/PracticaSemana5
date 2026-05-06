/**
 * MitigationCard - Muestra técnicas de mitigación de CSRF
 *
 * @param {Object}   props
 * @param {string}   props.title       - Nombre de la técnica
 * @param {string}   props.description - Descripción breve
 * @param {string}   props.icon        - Emoji representativo
 * @param {string}   props.code        - Snippet de código de ejemplo
 * @param {string}   props.level       - Nivel de efectividad: 'high' | 'medium'
 * @param {React.ReactNode} props.children - Notas adicionales
 */

export default function MitigationCard({
  title,
  description,
  icon,
  code,
  level = 'high',
  children,
}) {
  const levelColor = level === 'high'
    ? 'var(--color-accent-3)'
    : 'var(--color-warning)'

  const levelLabel = level === 'high' ? 'ALTA EFECTIVIDAD' : 'MEDIA EFECTIVIDAD'

  return (
    <div style={{
      background: 'var(--color-surface)',
      border: `1px solid var(--color-border)`,
      borderRadius: '8px',
      padding: '1.25rem',
      position: 'relative',
      overflow: 'hidden',
      transition: 'transform 0.2s ease, border-color 0.2s ease',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.borderColor = levelColor
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.borderColor = 'var(--color-border)'
      }}
    >
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '2px',
        background: `linear-gradient(90deg, transparent, ${levelColor}, transparent)`,
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ fontSize: '1.3rem' }}>{icon}</span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.85rem',
            fontWeight: '700',
            color: 'var(--color-text-bright)',
            letterSpacing: '0.03em',
          }}>
            {title}
          </span>
        </div>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.6rem',
          color: levelColor,
          border: `1px solid ${levelColor}`,
          borderRadius: '3px',
          padding: '2px 7px',
          background: `${levelColor}15`,
        }}>
          {levelLabel}
        </span>
      </div>

      <p style={{
        fontSize: '0.88rem',
        color: 'var(--color-text)',
        lineHeight: '1.5',
        marginBottom: code ? '0.75rem' : '0',
        fontFamily: 'var(--font-body)',
      }}>
        {description}
      </p>

      {code && (
        <pre style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          color: 'var(--color-accent)',
          background: 'var(--color-surface-2)',
          border: '1px solid var(--color-border)',
          borderRadius: '4px',
          padding: '0.75rem',
          overflowX: 'auto',
          lineHeight: '1.5',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-all',
        }}>
          {code}
        </pre>
      )}

      {children && (
        <div style={{
          marginTop: '0.75rem',
          paddingTop: '0.75rem',
          borderTop: '1px solid var(--color-border)',
          fontSize: '0.8rem',
          color: 'var(--color-text-dim)',
          fontFamily: 'var(--font-mono)',
        }}>
          {children}
        </div>
      )}
    </div>
  )
}