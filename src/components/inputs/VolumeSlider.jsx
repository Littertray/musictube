function VolumeSlider({ value, onChange }) {
  return (
    <div className="volume-slider">
      <label className="volume-label">Volume</label>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export default VolumeSlider;
