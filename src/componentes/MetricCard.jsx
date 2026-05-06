/**
 * MetricCard - Componente de tarjeta de métrica para el dashboard CSRF
 *
 * @param {Object} props
 * @param {string}      props.title    - Título de la métrica
 * @param {string}      props.value    - Valor principal destacado
 * @param {string}      props.icon     - Emoji/icono representativo
 * @param {string}      props.badge    - Etiqueta de categoría
 * @param {string}      [props.variant] - Variante visual: 'danger' | 'success' | 'warning' | undefined
 * @param {number}      [props.delay]  - Delay de animación en ms
 * @param {React.ReactNode} props.children - Contenido adicional compuesto (patrón children)
 */

import styles from '@estilos/MetricCard.module.css'

/**
 * Componente MetricCard
 * Flujo unidireccional: datos vienen de props (padre → hijo)
 * Inmutabilidad: no modifica props recibidas
 * Composición: acepta children para contenido anidado flexible
 */
export default function MetricCard({
  title,
  value,
  icon,
  badge,
  variant,
  delay = 0,
  children,
}) {
  const cardClass = [
    styles.card,
    variant ? styles[variant] : '',
  ].filter(Boolean).join(' ')

  return (
    <article
      className={cardClass}
      style={{ animationDelay: `${delay}ms` }}
      aria-label={`Métrica: ${title}`}
    >
      <div className={styles.header}>
        {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
        {badge && <span className={styles.badge}>{badge}</span>}
      </div>

      <div className={styles.value}>{value}</div>
      <div className={styles.title}>{title}</div>

      {children && (
        <div className={styles.children}>
          {children}
        </div>
      )}
    </article>
  )
}