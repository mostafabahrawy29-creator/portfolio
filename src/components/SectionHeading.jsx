export function SectionHeading({ icon: Icon, eyebrow, title, highlight, description, align = 'left' }) {
  const center = align === 'center';
  return (
    <div className={`mb-12 max-w-2xl lg:mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      <span className="eyebrow reveal">
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {eyebrow}
      </span>
      <h2
        className="reveal mt-5 font-extrabold"
        style={{ '--d': 1, fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.1 }}
      >
        {title} {highlight && <span className="text-grad">{highlight}</span>}
      </h2>
      {description && (
        <p className="reveal mt-4 text-base leading-relaxed sm:text-lg" style={{ '--d': 2, color: 'var(--text-2)' }}>
          {description}
        </p>
      )}
    </div>
  );
}
