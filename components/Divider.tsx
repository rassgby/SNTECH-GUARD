export default function Divider() {
  const renderTrack = () => (
    <span>
      <span>Vérifier</span>
      <span className="dot"></span>
      <span className="outline">Former</span>
      <span className="dot"></span>
      <span>Conseiller</span>
      <span className="dot"></span>
      <span className="outline">Protéger</span>
      <span className="dot"></span>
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
