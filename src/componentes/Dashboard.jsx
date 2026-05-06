import styles from '@estilos/Dashboard.module.css'
import MetricCard from './MetricCard.jsx'
import AttackFlow from './AttackFlow.jsx'
import MitigationCard from './MitigationCard.jsx'

export default function Dashboard({ metrics, attackSteps, mitigations }) {
  const now = new Date().toLocaleString('es-PE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

  return (
    <main className={styles.dashboard}>
      <header className={styles.header}>
        <div className={styles.titleBlock}>
          <div className={styles.label}>Ciberseguridad · IS093A · UNCP</div>
          <h1 className={styles.title}>
            <span>CSRF</span> Security Dashboard
          </h1>
          <p className={styles.subtitle}>
            Cross-Site Request Forgery — Análisis, Vectores y Mitigación
          </p>
        </div>

        <div className={styles.statusBar}>
          <div className={styles.statusItem}>
            <span className={styles.statusDot} />
            SISTEMA ACTIVO
          </div>
          <div className={styles.statusItem}>
            <span className={`${styles.statusDot} ${styles.red}`} />
            VULNERABILIDAD CRÍTICA
          </div>
          <div className={styles.statusItem}>{now}</div>
        </div>
      </header>

      <section aria-label="Métricas de CSRF">
        <div className={styles.sectionTitle}>Indicadores Clave</div>
        <div className={styles.metricsGrid}>
          {metrics.map((metric, index) => (
            <MetricCard
              key={metric.id}
              title={metric.title}
              value={metric.value}
              icon={metric.icon}
              badge={metric.badge}
              variant={metric.variant}
              delay={index * 100}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--color-text-dim)',
                }}
              >
                {metric.detail}
              </span>
            </MetricCard>
          ))}
        </div>
      </section>

      <section aria-label="Análisis del ataque">
        <div className={styles.sectionTitle}>Anatomía del Ataque</div>
        <div className={styles.detailGrid}>
          <AttackFlow steps={attackSteps}>
            El ataque explota la sesión autenticada del usuario sin su
            consentimiento. El servidor no puede distinguir la solicitud
            legítima de la maliciosa.
          </AttackFlow>

          <div
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
              borderRadius: '8px',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.8rem',
                fontWeight: '700',
                color: 'var(--color-accent)',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
              }}
            >
              Definición Técnica
            </div>

            <p
              style={{
                fontSize: '0.9rem',
                lineHeight: '1.7',
                color: 'var(--color-text)',
              }}
            >
              <strong style={{ color: 'var(--color-text-bright)' }}>
                CSRF (Cross-Site Request Forgery)
              </strong>{' '}
              es un ataque que engaña al navegador de un usuario autenticado
              para que envíe solicitudes HTTP no autorizadas a una aplicación
              web de confianza, aprovechando que el navegador incluye
              automáticamente las cookies de sesión.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { label: 'CVE Relevante', val: 'CWE-352' },
                { label: 'OWASP Top 10', val: 'A01:2021 (Broken Access Control)' },
                { label: 'Impacto', val: 'Crítico — Acciones no autorizadas' },
                { label: 'Vector', val: 'Red / Interacción de usuario requerida' },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '0.5rem 0.75rem',
                    background: 'var(--color-surface-2)',
                    borderRadius: '4px',
                    gap: '1rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--color-text-dim)',
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--color-accent-3)',
                    }}
                  >
                    {item.val}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 'auto',
                padding: '0.75rem',
                background: 'rgba(255,68,68,0.06)',
                border: '1px solid rgba(255,68,68,0.25)',
                borderRadius: '6px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--color-accent-2)',
              }}
            >
              Objetivo: Ejecutar transferencias, cambio de contraseña, compras u
              otras acciones de alto impacto usando la identidad de la víctima.
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Técnicas de mitigación">
        <div className={styles.sectionTitle}>Estrategias de Mitigación</div>
        <div className={styles.metricsGrid}>
          {mitigations.map((m) => (
            <MitigationCard
              key={m.id}
              title={m.title}
              description={m.description}
              icon={m.icon}
              code={m.code}
              level={m.level}
            >
              {m.note}
            </MitigationCard>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <p>
          UNCP · Facultad de Ingeniería de Sistemas · IS093A — Desarrollo de
          Aplicaciones Web | Semana 05: React + Vite · CSR · Props &amp; Children ·
          CSS Modules
        </p>
      </footer>
    </main>
  )
}