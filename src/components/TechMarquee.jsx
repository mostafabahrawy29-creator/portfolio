const TECH = [
  'Python', 'SQL', 'R', 'Scikit-Learn', 'XGBoost', 'CatBoost', 'LightGBM', 'Optuna',
  'Statsmodels', 'SARIMA', 'Pandas', 'NumPy', 'Power BI', 'Streamlit', 'SAS', 'SHAP', 'Plotly', 'Git',
];

export function TechMarquee() {
  const items = [...TECH, ...TECH];
  return (
    <div
      className="marquee overflow-hidden border-y py-5"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-alt)' }}
      aria-label="Technologies"
    >
      <ul className="marquee-track">
        {items.map((t, i) => (
          <li
            key={i}
            aria-hidden={i >= TECH.length}
            className="flex items-center gap-10 pr-10 text-lg font-bold whitespace-nowrap sm:text-xl"
            style={{ color: 'var(--text-3)' }}
          >
            {t}
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--rose)' }} />
          </li>
        ))}
      </ul>
    </div>
  );
}
