type MobileStickyBarProps = {
  calendlyUrl: string
  whatsappUrl: string
  onCalendlyClick: () => void
  onWhatsappClick: () => void
}

function MobileStickyBar({
  calendlyUrl,
  whatsappUrl,
  onCalendlyClick,
  onWhatsappClick,
}: MobileStickyBarProps) {
  return (
    <div className="mobile-sticky-bar" aria-label="Actions rapides">
      <a href={whatsappUrl || '#contact'} className="sticky-secondary" onClick={onWhatsappClick}>
        WhatsApp
      </a>
      <a href={calendlyUrl || '#contact'} className="sticky-primary" onClick={onCalendlyClick}>
        Appel 15 min
      </a>
    </div>
  )
}

export default MobileStickyBar
