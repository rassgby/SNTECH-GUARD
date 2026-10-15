export default function Divider() {
  const renderTrack = () => (
    <span>
      <span>Vérifier</span>
      <span className="dot" />
      <span className="outline">Former</span>
      <span className="dot" />
      <span className="gold">Conseiller</span>
      <span className="dot" />
      <span className="outline">Protéger</span>
      <span className="dot" />
      <span>Anticiper</span>
      <span className="dot" />
      <span className="outline">Défendre</span>
      <span className="dot" />
    </span>
  );

  return (
    <div className="divider-large">
      <div className="divider-track">
        {renderTrack()}
        {renderTrack()}
      </div>
    </div>
  );
}
