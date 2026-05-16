const LABELS = ['AI Strategy', 'UX Design', 'Machine Learning', 'Data Ethics', 'Product Discovery', 'LLM Apps'];

const DOT_COLORS = ['var(--pw-pink)', 'var(--pw-yellow)', 'var(--pw-mint)', 'var(--pw-primary)'] as const;

export const MarqueeStrip = () => {
  const segment = (
    <>
      {LABELS.map((label, i) => (
        <span key={`${label}-${i}`} className="pw-marquee__group">
          <span className="pw-marquee__item">{label}</span>
          <span
            className="pw-marquee__dot"
            style={{ background: DOT_COLORS[i % DOT_COLORS.length] }}
            aria-hidden
          />
        </span>
      ))}
    </>
  );

  return (
    <div className="pw-marquee" aria-hidden="true">
      <div className="pw-marquee__track">
        {segment}
        {segment}
      </div>
    </div>
  );
};
