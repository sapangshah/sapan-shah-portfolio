const metrics = [
  { label: "Sessions", value: "24.8k", delta: "+9.2%", spark: "0,12 6,10 12,11 18,7 24,8 30,4 40,2", up: true },
  { label: "Conversion", value: "3.9%", delta: "+0.6%", spark: "0,10 8,11 14,8 20,9 28,5 34,6 40,3", up: true },
  { label: "Avg. session", value: "4m 12s", delta: "+3.1%", spark: "0,9 7,8 13,10 20,6 27,7 33,4 40,4", up: true },
  { label: "Anomalies", value: "2", delta: "Review", spark: "0,4 8,5 14,3 20,11 26,5 33,4 40,5", up: false },
];

const sources = [
  { label: "Organic", value: "45%", color: "#a78bfa", dash: 45, offset: 25 },
  { label: "Direct", value: "28%", color: "#22d3ee", dash: 28, offset: -20 },
  { label: "Referral", value: "17%", color: "#60a5fa", dash: 17, offset: -48 },
  { label: "Social", value: "10%", color: "#f472b6", dash: 10, offset: -65 },
];

export function AnalyticsPreview() {
  return (
    <div className="pv pv-analytics">
      <div className="pv-analytics__top">
        <span className="pv-analytics__logo">
          <i />
          Insights
        </span>
        <span className="pv-analytics__tabs">
          <span>Overview</span>
          <span>Reports</span>
          <span>Models</span>
        </span>
        <span className="pv-analytics__range">
          <span>7D</span>
          <span className="is-active">30D</span>
          <span>90D</span>
        </span>
      </div>

      <div className="pv-analytics__metrics">
        {metrics.map((metric) => (
          <div key={metric.label} className="pv-analytics__metric">
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
            <div className="pv-analytics__metric-foot">
              <em className={metric.up ? "up" : "warn"}>{metric.delta}</em>
              <svg viewBox="0 0 40 14" aria-hidden="true">
                <polyline
                  points={metric.spark}
                  fill="none"
                  stroke={metric.up ? "#22d3ee" : "#fbbf24"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>

      <div className="pv-analytics__row">
        <div className="pv-analytics__panel pv-analytics__chart">
          <div className="pv-analytics__panel-head">
            <strong>Traffic trend</strong>
            <span>
              <i className="dot-a" />
              Sessions
              <i className="dot-b" />
              Forecast
            </span>
          </div>
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="pv-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#8b5cf6" stopOpacity=".55" />
                <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[10, 20, 30].map((y) => (
              <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="#ffffff" strokeOpacity=".07" strokeWidth=".4" />
            ))}
            <path
              d="M0 30 C8 28 12 20 20 22 S34 31 42 19 S58 9 66 15 S82 21 90 9 L100 6 V40 H0 Z"
              fill="url(#pv-area)"
            />
            <path
              d="M0 30 C8 28 12 20 20 22 S34 31 42 19 S58 9 66 15 S82 21 90 9 L100 6"
              fill="none"
              stroke="#a78bfa"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <path
              d="M0 33 C10 31 16 27 26 27 S42 28 52 22 S72 18 82 14 L100 11"
              fill="none"
              stroke="#22d3ee"
              strokeWidth=".8"
              strokeDasharray="2 1.6"
              strokeLinecap="round"
            />
            <line x1="66" x2="66" y1="3" y2="40" stroke="#ffffff" strokeOpacity=".18" strokeWidth=".4" />
            <circle cx="66" cy="15" r="1.6" fill="#0b0d1c" stroke="#fff" strokeWidth=".7" />
          </svg>
          <span className="pv-analytics__tip">Sessions 1,284</span>
        </div>

        <div className="pv-analytics__panel pv-analytics__donut">
          <div className="pv-analytics__panel-head">
            <strong>Sources</strong>
          </div>
          <div className="pv-analytics__donut-body">
            <svg viewBox="0 0 42 42" aria-hidden="true">
              <circle cx="21" cy="21" r="15.9155" fill="none" stroke="#ffffff" strokeOpacity=".07" strokeWidth="5" />
              {sources.map((s) => (
                <circle
                  key={s.label}
                  cx="21"
                  cy="21"
                  r="15.9155"
                  fill="none"
                  stroke={s.color}
                  strokeWidth="5"
                  strokeDasharray={`${s.dash - 1} ${100 - s.dash + 1}`}
                  strokeDashoffset={s.offset}
                />
              ))}
            </svg>
            <ul>
              {sources.map((s) => (
                <li key={s.label}>
                  <i style={{ background: s.color }} />
                  {s.label}
                  <b>{s.value}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="pv-analytics__insight">
        <span className="pv-analytics__spark">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m11 3 1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9L11 3Z" fill="currentColor" />
          </svg>
        </span>
        <span>
          <strong>AI insight</strong>
          Organic search shows the strongest growth this period. Review top landing pages for further gains.
        </span>
        <span className="pv-analytics__btn">View details</span>
      </div>
    </div>
  );
}
