import { ArrowRight, BadgeCheck, CalendarDays, CheckCircle2, MessageCircle } from 'lucide-react'
import './App.css'
import MobileStickyBar from './components/MobileStickyBar'
import { landingContent } from './content/landing.fr'
import { trackClick } from './utils/trackClick'

function App() {
  const { contact, examples, footer, hero, resultSection } = landingContent

  const handleCalendlyClick = () => {
    trackClick('calendly')
  }

  const handleWhatsappClick = () => {
    trackClick('whatsapp')
  }

  return (
    <main className="page-shell">
      <section className="hero-section" id="top">
        <div className="hero-copy">
          <span className="eyebrow">
            <BadgeCheck size={16} />
            {hero.eyebrow}
          </span>
          <h1>{hero.title}</h1>
          <p className="hero-text">
            {hero.description}
          </p>
          <div className="hero-actions">
            <a
              href={contact.calendlyUrl || '#contact'}
              className="primary-action"
              onClick={handleCalendlyClick}
            >
              <CalendarDays size={18} />
              {hero.primaryCta}
            </a>
            <a
              href={contact.whatsappUrl || '#contact'}
              className="secondary-action"
              onClick={handleWhatsappClick}
            >
              <MessageCircle size={18} />
              {hero.secondaryCta}
            </a>
          </div>
          <ul className="highlight-list">
            {hero.reassurance.map((item) => (
              <li key={item}>
                <CheckCircle2 size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-card" aria-label="Réassurance client">
          <div className="hero-card__top">
            <span>{contact.city || 'Contact rapide'}</span>
            <span>{contact.email || 'Prise de rendez-vous'}</span>
          </div>
          <div className="hero-card__body">
            <p className="hero-card__label">Prise de contact simple</p>
            <h2>Une page pensée pour transformer les visites en demandes concrètes.</h2>
            <p>
              Appel, WhatsApp, devis, e-mail: les chemins de contact sont visibles tout de suite et
              restent faciles à trouver même sur mobile.
            </p>
          </div>
          <div className="hero-card__metrics hero-card__reassurance">
            {hero.reassurance.map((item) => (
              <div key={item} className="metric-card">
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="brand-strip" aria-label="Points clés">
        <div>
          <CheckCircle2 size={18} />
          Plus clair dès la première lecture
        </div>
        <div>
          <CheckCircle2 size={18} />
          Plus crédible pour lancer de la pub
        </div>
        <div>
          <CheckCircle2 size={18} />
          Plus simple à contacter sur mobile
        </div>
      </section>

      <section className="content-section" id="resultat">
        <div className="section-heading">
          <span className="section-kicker">{resultSection.kicker}</span>
          <h2>{resultSection.title}</h2>
          <p>Une landing plus claire aide à mieux présenter votre offre et à générer plus d’intérêt au bon moment.</p>
        </div>
        <div className="service-grid result-grid">
          {resultSection.items.map((item) => (
            <article key={item} className="service-card">
              <div className="service-icon">
                <CheckCircle2 size={22} />
              </div>
              <h3>{item}</h3>
              <p>
                Une structure plus lisible, des appels à l’action mieux placés et une présentation
                mieux pensée augmentent naturellement les prises de contact.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="examples">
        <div className="section-heading">
          <span className="section-kicker">{examples.kicker}</span>
          <h2>{examples.title}</h2>
          <p>{examples.description}</p>
        </div>
        <div className="examples-grid">
          {examples.cards.map((card, index) => (
            <article key={card.title} className="example-card">
              <div className="example-media">
                <span className="example-badge">{examples.badge}</span>
                <img
                  src={card.image}
                  alt={card.alt}
                  loading={index === 0 ? undefined : 'lazy'}
                  decoding="async"
                />
              </div>
              <div className="example-copy">
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
                <a
                  href={contact.whatsappUrl || '#contact'}
                  className="card-cta"
                  onClick={handleWhatsappClick}
                >
                  {examples.cta}
                  <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-panel" id="contact">
        <div>
          <span className="section-kicker">Contact</span>
          <h2>{footer.title}</h2>
          <p>
            {footer.description}
          </p>
          {[contact.city, contact.email].some(Boolean) ? (
            <p className="contact-line">{[contact.city, contact.email].filter(Boolean).join(' · ')}</p>
          ) : null}
        </div>
        <div className="cta-actions">
          <a
            href={contact.whatsappUrl || '#top'}
            className="secondary-action"
            onClick={handleWhatsappClick}
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
          <a
            href={contact.calendlyUrl || '#top'}
            className="primary-action"
            onClick={handleCalendlyClick}
          >
            <CalendarDays size={18} />
            Appel 15 min
          </a>
        </div>
      </section>

      <MobileStickyBar
        calendlyUrl={contact.calendlyUrl}
        whatsappUrl={contact.whatsappUrl}
        onCalendlyClick={handleCalendlyClick}
        onWhatsappClick={handleWhatsappClick}
      />
    </main>
  )
}

export default App
