const navItems = [
  { label: "Dashboard", path: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" },
  { label: "Orders", path: "M6 7h12l-1 12H7L6 7zM9 7a3 3 0 0 1 6 0" },
  { label: "Customers", path: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M17 11a2.5 2.5 0 1 0 0-5M18 14c2 .5 3 2.5 3 5" },
  { label: "Analytics", path: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
  { label: "Billing", path: "M3 7h18v12H3zM3 11h18" },
  { label: "Settings", path: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12l2-1-1-3-2 .5-1.5-1.5.5-2-3-1-1 2h-2l-1-2-3 1 .5 2L6 8.500 4 8l-1 3 2 1v2l-2 1 1 3 2-.5L7.500 19l-.5 2 3 1 1-2h2l1 2 3-1-.5-2 1.500-1.500 2 .5 1-3-2-1z" },
];

const kpis = [
  { label: "Revenue", value: "$48.2k", delta: "+12.4%", tone: "blue", spark: "0,14 6,11 12,12 18,7 24,9 30,4 40,3", path: "M12 3v18M16 7H10a2.500 2.500 0 0 0 0 5h4a2.500 2.500 0 0 1 0 5H8" },
  { label: "Orders", value: "1,284", delta: "+8.1%", tone: "violet", spark: "0,12 7,13 13,9 19,10 26,5 33,6 40,3", path: "M6 7h12l-1 12H7L6 7zM9 7a3 3 0 0 1 6 0" },
  { label: "Customers", value: "892", delta: "+5.3%", tone: "teal", spark: "0,11 8,10 14,12 21,7 28,8 34,4 40,5", path: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.300 2.700-6 6-6s6 2.700 6 6" },
  { label: "Refunds", value: "1.8%", delta: "-0.4%", tone: "amber", spark: "0,4 8,6 14,5 20,9 27,8 34,11 40,12", path: "M4 12a8 8 0 1 0 3-6.200M4 4v4h4" },
];

const orders = [
  { initials: "MR", name: "Maya R.", id: "#10482", status: "Paid", amount: "$240.00", hue: "a" },
  { initials: "JK", name: "Jon K.", id: "#10481", status: "Pending", amount: "$89.50", hue: "b" },
  { initials: "AP", name: "Aisha P.", id: "#10480", status: "Paid", amount: "$412.00", hue: "c" },
  { initials: "LM", name: "Leo M.", id: "#10479", status: "Failed", amount: "$56.00", hue: "d" },
];

const months = ["Jan", "Mar", "May", "Jul", "Sep", "Nov"];

export function AdminPreview() {
  return (
    <div className="pv pv-admin">
      <aside className="pv-admin__side">
        <div className="pv-admin__brand">
          <i />
          Console
        </div>
        <span className="pv-admin__menu-label">Menu</span>
        <ul>
          {navItems.map((item, i) => (
            <li key={item.label} className={i === 0 ? "is-active" : undefined}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={item.path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item.label}
            </li>
          ))}
        </ul>
        <div className="pv-admin__promo">
          <strong>Pro workspace</strong>
          <span>Unlock team reports</span>
          <em>Upgrade</em>
        </div>
      </aside>

      <div className="pv-admin__main">
        <div className="pv-admin__top">
          <span>
            <strong>Overview</strong>
            <small>Welcome back, Admin</small>
          </span>
          <span className="pv-admin__segment">
            <span>Week</span>
            <span className="is-active">Month</span>
            <span>Year</span>
          </span>
          <span className="pv-admin__search">Search…</span>
          <i className="pv-admin__avatar" />
        </div>

        <div className="pv-admin__cards">
          {kpis.map((kpi) => (
            <div key={kpi.label} className={`pv-admin__card tone-${kpi.tone}`}>
              <span className="pv-admin__chip">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={kpi.path} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="pv-admin__card-label">{kpi.label}</span>
              <strong>{kpi.value}</strong>
              <div className="pv-admin__card-foot">
                <em className={kpi.delta.startsWith("-") ? "down" : "up"}>{kpi.delta}</em>
                <svg viewBox="0 0 40 16" aria-hidden="true">
                  <polyline points={kpi.spark} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="pv-admin__panels">
          <div className="pv-admin__panel pv-admin__panel--chart">
            <div className="pv-admin__panel-head">
              <span>
                <strong>Revenue</strong>
                <small>vs. previous period</small>
              </span>
              <b>$48.2k</b>
            </div>
            <svg viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true" className="pv-admin__chart">
              <defs>
                <linearGradient id="pv-admin-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#6366f1" stopOpacity=".32" />
                  <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="pv-admin-line" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#3b82f6" />
                  <stop offset="1" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
              {[12, 24, 36].map((y) => (
                <line key={y} x1="0" x2="120" y1={y} y2={y} stroke="#e8ecf5" strokeWidth=".4" strokeDasharray="1.5 1.5" />
              ))}
              <path d="M0 38 C10 36 14 28 24 30 S40 38 50 26 S68 14 78 20 S96 12 106 8 L120 5 V50 H0 Z" fill="url(#pv-admin-area)" />
              <path
                d="M0 38 C10 36 14 28 24 30 S40 38 50 26 S68 14 78 20 S96 12 106 8 L120 5"
                fill="none"
                stroke="url(#pv-admin-line)"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <line x1="78" x2="78" y1="6" y2="50" stroke="#6366f1" strokeOpacity=".25" strokeWidth=".4" strokeDasharray="1.5 1.5" />
              <circle cx="78" cy="20" r="1.8" fill="#fff" stroke="#6366f1" strokeWidth=".9" />
            </svg>
            <div className="pv-admin__months">
              {months.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>

          <div className="pv-admin__panel">
            <div className="pv-admin__panel-head">
              <span>
                <strong>Recent orders</strong>
                <small>Last 24 hours</small>
              </span>
              <b className="link">View all</b>
            </div>
            <ul className="pv-admin__orders">
              {orders.map((order) => (
                <li key={order.id}>
                  <i className={`av av-${order.hue}`}>{order.initials}</i>
                  <span className="who">
                    {order.name}
                    <small>{order.id}</small>
                  </span>
                  <span className={`status status-${order.status.toLowerCase()}`}>{order.status}</span>
                  <b>{order.amount}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
