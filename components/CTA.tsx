export default function CTA() {
  return (
    <section className="cta" id="contact">
      <div className="cta-card">
        <div className="cta-content">
          <div className="cta-tag">Premier échange gratuit</div>

          <h2 className="cta-title">
            Et si on commençait
            <br />
            par <span className="blue">se parler</span>&nbsp;?
          </h2>

          <div className="cta-right">
            <p>
              30 minutes pour comprendre vos enjeux, identifier vos priorités,
              et vous indiquer les premiers leviers à activer.
              Sans engagement.
            </p>
            <a href="mailto:contact@sntechguard.com" className="cta-btn">
              Réserver un échange
              <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
