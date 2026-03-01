'use client';

import { useMemo, useState } from 'react';

const months = ['Mar 26', 'Apr 26', 'May 26', 'Jun 26', 'Jul 26', 'Aug 26', 'Sep 26', 'Oct 26', 'Nov 26', 'Dec 26'];

const snapshot = {
  asOf: '2026-03-01',
  note: 'Widok rynku polskiego dla systemów bankowości maszynowej (agenci + autonomiczne workflow na szynach bankowych).',
  marketToday: {
    trackedInstitutions: 74,
    machineBankingPrograms: 118,
    activePilots: 46,
    controlledSharePct: 84,
    autonomousSharePct: 16,
  },
  growth12m: { bear: 0.32, base: 0.68, bull: 1.15 },
};

const segments = [
  {
    id: 'bank-integrated',
    title: 'A) Zintegrowane z bankiem Machine Systems',
    definition:
      'Machine systems operating inside existing Polish banking controls (approval flows, AML/KYC checks, treasury policy layers).',
    statusToday: {
      participants: 78,
      growth3m: '+22%',
      controlled: 88,
      free: 12,
      strongestUseCases: 'Corporate payment ops, reconciliation, compliance checks, internal treasury workflows',
    },
    marketPotential12m: {
      tam: '€0.9B - €1.8B (software + implementation + managed controls)',
      baseGrowth: '+68%',
      keyDriver: 'Banks and enterprises digitizing operational finance with policy-first automation',
      risk: 'Procurement cycles + regulatory sign-off latency',
    },
    salesChannels: ['Bank partnerships', 'Compliance integrators', 'Enterprise outbound', 'Fintech alliances'],
  },
  {
    id: 'machine-native',
    title: 'B) Natywne maszynowo Banking Rails',
    definition:
      'Systemy finansowe machine-first wykorzystujące API bankowe, rachunki wirtualne, programowalne wypłaty i autonomiczną logikę treasury.',
    statusToday: {
      participants: 40,
      growth3m: '+39%',
      controlled: 72,
      free: 28,
      strongestUseCases: 'Marketplace payout engines, autonomous invoicing, high-frequency treasury routing, risk scoring',
    },
    marketPotential12m: {
      tam: '€0.5B - €1.2B (higher volatility, faster growth)',
      baseGrowth: '+96%',
      keyDriver: 'API-native finance stacks and machine-led operations in SMB + platform businesses',
      risk: 'Regulatory ambiguity and dependency on provider policy changes',
    },
    salesChannels: ['Fintech communities', 'API ecosystem GTM', 'Partner-led resale', 'Product-led inbound'],
  },
];

const incomeStreams = [
  {
    key: 'bank-ops-setup',
    color: '#22d3ee',
    name: 'Machine Banking Ops Setup (Enterprise)',
    segment: 'Zintegrowane z bankiem',
    marketPotential: 'Wysoki (krótki termin)',
    channel: 'Direct enterprise sales + partner co-sell',
    expectedReturnPer100: { downside: 130, base: 270, upside: 520 },
    baseMonthly: [2600, 3300, 4200, 5200, 6100, 7000, 7900, 8800, 9800, 10900],
    example: 'Example: rollout for payment orchestration + controls in one mid-market finance team.',
  },
  {
    key: 'reconciliation-automation',
    color: '#a78bfa',
    name: 'Reconciliation Automation Package',
    segment: 'Zintegrowane z bankiem',
    marketPotential: 'Wysoki (powtarzalny)',
    channel: 'CFO/referral-driven',
    expectedReturnPer100: { downside: 110, base: 230, upside: 460 },
    baseMonthly: [1400, 1800, 2400, 3000, 3600, 4300, 5000, 5700, 6500, 7400],
    example: 'Example: automated matching and exception handling for multi-account operations.',
  },
  {
    key: 'aml-risk-layer',
    color: '#34d399',
    name: 'AML / Risk Rule Layer as Service',
    segment: 'Both',
    marketPotential: 'Średnio-wysoki',
    channel: 'Compliance partners + fintech channels',
    expectedReturnPer100: { downside: 90, base: 210, upside: 420 },
    baseMonthly: [1000, 1300, 1700, 2200, 2800, 3400, 4000, 4700, 5400, 6200],
    example: 'Example: managed policy updates and alert triage for machine-triggered transactions.',
  },
  {
    key: 'treasury-agent-retainer',
    color: '#f59e0b',
    name: 'Treasury Machine Agent Retainer',
    segment: 'Natywne maszynowo',
    marketPotential: 'Bardzo wysoki (high-ticket)',
    channel: 'Founder network + fintech partnerships',
    expectedReturnPer100: { downside: 150, base: 330, upside: 760 },
    baseMonthly: [1800, 2600, 3700, 5000, 6400, 7900, 9400, 11100, 12900, 14900],
    example: 'Example: continuous treasury routing + risk guardrails for platform operators.',
  },
  {
    key: 'api-banking-referrals',
    color: '#f472b6',
    name: 'API Banking Referral Brokerage',
    segment: 'Both',
    marketPotential: 'Średnio-wysoki',
    channel: 'Ecosystem intros + implementation partners',
    expectedReturnPer100: { downside: 70, base: 190, upside: 610 },
    baseMonthly: [700, 1000, 1400, 1900, 2500, 3200, 4000, 4900, 5900, 7000],
    example: 'Example: partner-led account conversions with revshare on activated programs.',
  },
  {
    key: 'audit-readiness',
    color: '#60a5fa',
    name: 'Audit Readiness + Control Evidence',
    segment: 'Zintegrowane z bankiem',
    marketPotential: 'High',
    channel: 'Audit firms + direct compliance teams',
    expectedReturnPer100: { downside: 120, base: 250, upside: 490 },
    baseMonthly: [900, 1300, 1800, 2400, 3000, 3700, 4500, 5400, 6400, 7500],
    example: 'Example: implementation of evidence trails for machine-initiated banking actions.',
  },
  {
    key: 'machine-banking-research',
    color: '#f97316',
    name: 'Poland Machine Banking Intelligence Subscription',
    segment: 'Both',
    marketPotential: 'Medium',
    channel: 'Content-led inbound + analyst network',
    expectedReturnPer100: { downside: 80, base: 200, upside: 430 },
    baseMonthly: [600, 900, 1300, 1700, 2200, 2800, 3400, 4100, 4900, 5800],
    example: 'Example: monthly intelligence brief for fintech operators and banking product teams.',
  },
];

const statusBands = [
  {
    name: 'Kontrolowany',
    meaning: 'Hard approval gates, policy constraints, and auditability by design',
    whyItMatters: 'Essential for regulated banking deployments',
  },
  {
    name: 'Hybrydowy',
    meaning: 'Autonomous where low-risk, human escalation on threshold events',
    whyItMatters: 'Balances speed with control requirements',
  },
  {
    name: 'Wolny',
    meaning: 'Broader autonomous execution with limited intervention points',
    whyItMatters: 'Fast innovation, higher supervisory risk',
  },
];

const scenarioMultipliers = { downside: 0.62, base: 1, upside: 1.75 };

export default function Home() {
  const [roiBazowy, setRoiBazowy] = useState(1000);
  const [segmentFilter, setSegmentFilter] = useState('Wszystkie');
  const [scenario, setScenario] = useState('base');
  const [visibleStreams, setVisibleStreams] = useState(() => Object.fromEntries(incomeStreams.map((s) => [s.key, true])));

  const filteredIncomeStreams = useMemo(() => {
    const bySegment = segmentFilter === 'Wszystkie'
      ? incomeStreams
      : incomeStreams.filter((x) => x.segment === segmentFilter || x.segment === 'Both');
    return bySegment.filter((x) => visibleStreams[x.key]);
  }, [segmentFilter, visibleStreams]);

  const chartSeries = useMemo(() => {
    const m = scenarioMultipliers[scenario] || 1;
    return filteredIncomeStreams.map((s) => ({
      key: s.key,
      name: s.name,
      color: s.color,
      values: s.baseMonthly.map((v) => Math.round(v * m)),
    }));
  }, [filteredIncomeStreams, scenario]);

  const totals = useMemo(() => {
    const monthlyTotals = months.map((_, i) => chartSeries.reduce((sum, s) => sum + (s.values[i] || 0), 0));
    const cumulative = monthlyTotals.reduce((a, b) => a + b, 0);
    return {
      monthlyTotals,
      cumulative,
      avgMonthly: Math.round(cumulative / months.length),
      decRunRate: monthlyTotals[monthlyTotals.length - 1] || 0,
    };
  }, [chartSeries]);

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brandRow}>
          <img src="/klos-logo.png" alt="KŁOS" style={styles.logo} />
          <div>
            <h1 style={{ margin: 0, fontSize: 36 }}>KŁOS • Polski Dashboard Bankowości Maszynowej</h1>
            <p style={styles.sub}>Analiza rynku systemów bankowości maszynowej: strumienie przychodów, oś czasu i wzrost segmentów.</p>
            <p style={styles.dim}>Stan na: {snapshot.asOf} • {snapshot.note}</p>
          </div>
        </div>
      </header>

      <section style={styles.kpiRow}>
        <Kpi label="Monitorowane instytucje" value={fmt(snapshot.marketToday.trackedInstitutions)} accent="#60a5fa" />
        <Kpi label="Programy maszynowe" value={fmt(snapshot.marketToday.machineBankingPrograms)} accent="#22d3ee" />
        <Kpi label="Aktywne pilotaże" value={fmt(snapshot.marketToday.activePilots)} accent="#a78bfa" />
        <Kpi label="Udział kontrolowany" value={`${snapshot.marketToday.controlledSharePct}%`} accent="#34d399" />
        <Kpi label="Udział autonomiczny" value={`${snapshot.marketToday.autonomousSharePct}%`} accent="#f472b6" />
      </section>

      <section style={styles.cardGlow}>
        <h2 style={styles.h2}>Scenariusze wzrostu na 12 miesięcy (Polska)</h2>
        <div style={styles.scenarioRow}>
          <ScenarioPill name="Niedźwiedzi" value={pct(snapshot.growth12m.bear)} color="#fda4af" />
          <ScenarioPill name="Bazowy" value={pct(snapshot.growth12m.base)} color="#93c5fd" />
          <ScenarioPill name="Byczy" value={pct(snapshot.growth12m.bull)} color="#86efac" />
        </div>
      </section>

      <section style={styles.grid2}>
        {segments.map((seg, idx) => (
          <SegmentBox key={seg.id} seg={seg} tone={idx === 0 ? 'cyan' : 'violet'} />
        ))}
      </section>

      <section style={styles.cardGlow}>
        <h2 style={styles.h2}>Model statusów (jasny podział)</h2>
        <div style={styles.statusCardGrid}>
          {statusBands.map((r) => (
            <div key={r.name} style={styles.statusCard}>
              <div style={styles.statusTitle}>{r.name}</div>
              <div style={styles.statusMeaning}>{r.meaning}</div>
              <div style={styles.statusImpact}>{r.whyItMatters}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={styles.card}>
        <div style={styles.toolbar}>
          <h2 style={{ ...styles.h2, margin: 0 }}>Strumienie przychodów (ROI)</h2>
          <div style={styles.toolbarGroup}>
            <span style={styles.controlLabel}>Baza ROI:</span>
            <button style={roiBazowy === 100 ? styles.btnActive : styles.btn} onClick={() => setRoiBazowy(100)}>€100</button>
            <button style={roiBazowy === 1000 ? styles.btnActive : styles.btn} onClick={() => setRoiBazowy(1000)}>€1.000</button>
          </div>
          <div style={styles.toolbarGroup}>
            <span style={styles.controlLabel}>Segment:</span>
            {['Wszystkie', 'Zintegrowane z bankiem', 'Natywne maszynowo'].map((f) => (
              <button key={f} style={segmentFilter === f ? styles.btnActive : styles.btn} onClick={() => setSegmentFilter(f)}>{f}</button>
            ))}
          </div>
        </div>

        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                <Th>Strumień przychodu</Th>
                <Th>Segment</Th>
                <Th>Potencjał rynkowy</Th>
                <Th>Kanał sprzedaży</Th>
                <Th>Zwrot na {eur(roiBazowy)} (Down/Bazowy/Up)</Th>
                <Th>Konkretny przykład</Th>
              </tr>
            </thead>
            <tbody>
              {incomeStreams.filter((r) => segmentFilter === 'Wszystkie' || r.segment === segmentFilter || r.segment === 'Both').map((r) => {
                const scaled = scaleReturns(r.expectedReturnPer100, roiBazowy / 100);
                return (
                  <tr key={r.key} style={!visibleStreams[r.key] ? styles.rowMuted : undefined}>
                    <Td>
                      <button
                        onClick={() => setVisibleStreams((prev) => ({ ...prev, [r.key]: !prev[r.key] }))}
                        style={{ ...styles.streamToggle, borderColor: r.color, color: visibleStreams[r.key] ? '#fff' : '#9fb1cf' }}
                      >
                        <span style={{ ...styles.dot, background: r.color }} /> {r.name}
                      </button>
                    </Td>
                    <Td>{r.segment}</Td>
                    <Td>{r.marketPotential}</Td>
                    <Td>{r.channel}</Td>
                    <Td>{eur(scaled.downside)} / {eur(scaled.base)} / {eur(scaled.upside)}</Td>
                    <Td>{r.example}</Td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section style={styles.cardGlow}>
        <div style={styles.toolbar}>
          <h2 style={{ ...styles.h2, margin: 0 }}>Oś przychodów (marzec 2026 → grudzień 2026)</h2>
          <div style={styles.toolbarGroup}>
            <span style={styles.controlLabel}>Scenariusz:</span>
            {['downside', 'base', 'upside'].map((s) => (
              <button key={s} style={scenario === s ? styles.btnActive : styles.btn} onClick={() => setScenario(s)}>
                {cap(s)}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.kpiRow3}>
          <Kpi label="Przychód skumulowany" value={eur(totals.cumulative)} accent="#22d3ee" />
          <Kpi label="Średni przychód miesięczny" value={eur(totals.avgMonthly)} accent="#a78bfa" />
          <Kpi label="Run-rate grudzień 2026" value={eur(totals.decRunRate)} accent="#34d399" />
        </div>

        <LineChart series={chartSeries} months={months} />
      </section>

      <footer style={styles.footer}>Zaprojektowane jako wewnętrzny kokpit strategiczny do planowania rynku bankowości maszynowej w Polsce.</footer>
    </main>
  );
}

function SegmentBox({ seg, tone }) {
  const controlled = Number(seg.statusToday.controlled || 0);
  const free = Number(seg.statusToday.free || 0);
  const hybrid = Math.max(0, 100 - controlled - free);
  const bar = tone === 'cyan' ? ['#06b6d4', '#22c55e', '#f472b6'] : ['#8b5cf6', '#34d399', '#f97316'];
  const donut = `conic-gradient(${bar[0]} 0 ${controlled}%, ${bar[1]} ${controlled}% ${controlled + hybrid}%, ${bar[2]} ${controlled + hybrid}% 100%)`;

  return (
    <article style={{ ...styles.card, ...(tone === 'cyan' ? styles.cardCyan : styles.cardViolet) }}>
      <h2 style={styles.h2}>{seg.title}</h2>
      <p style={styles.p}>{seg.definition}</p>

      <div style={styles.segmentTopGrid}>
        <div style={styles.innerKpiRow}>
          <MiniKpi label="Uczestnicy" value={fmt(seg.statusToday.participants)} />
          <MiniKpi label="Wzrost 3M" value={seg.statusToday.growth3m} />
        </div>
        <div style={styles.donutWrap}>
          <div style={{ ...styles.donut, background: donut }}>
            <div style={styles.donutInner}>{controlled}%</div>
          </div>
          <div style={styles.donutLabel}>Rdzeń kontrolowany</div>
        </div>
      </div>

      <div style={styles.segmentBarWrap}>
        <div style={styles.segmentLegend}>Miks statusów</div>
        <div style={styles.segmentBar}>
          <div style={{ ...styles.segmentPart, width: `${controlled}%`, background: bar[0] }} />
          <div style={{ ...styles.segmentPart, width: `${hybrid}%`, background: bar[1] }} />
          <div style={{ ...styles.segmentPart, width: `${free}%`, background: bar[2] }} />
        </div>
        <div style={styles.legendRow}>
          <LegendDot color={bar[0]} text={`Kontrolowany ${controlled}%`} />
          <LegendDot color={bar[1]} text={`Hybrydowy ${hybrid}%`} />
          <LegendDot color={bar[2]} text={`Wolny ${free}%`} />
        </div>
      </div>

      <h3 style={styles.h3}>Potencjał rynkowy (12m)</h3>
      <ul style={styles.list}>
        <li>TAM estimate: {seg.marketPotential12m.tam}</li>
        <li>Wzrost bazowy: <b>{seg.marketPotential12m.baseGrowth}</b></li>
        <li>Główny czynnik: {seg.marketPotential12m.keyDriver}</li>
        <li>Główne ryzyko: {seg.marketPotential12m.risk}</li>
        <li>Strongest use cases: {seg.statusToday.strongestUseCases}</li>
      </ul>

      <h3 style={styles.h3}>Kanał sprzedażys</h3>
      <div style={styles.tags}>{seg.salesChannels.map((c) => <span style={styles.tag} key={c}>{c}</span>)}</div>
    </article>
  );
}

function LineChart({ series, months }) {
  const W = 1120;
  const H = 340;
  const P = { t: 20, r: 20, b: 56, l: 64 };
  const innerW = W - P.l - P.r;
  const innerH = H - P.t - P.b;

  const maxY = Math.max(1000, ...series.flatMap((s) => s.values));
  const niceMax = Math.ceil(maxY / 1000) * 1000;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(niceMax * t));

  const x = (i) => P.l + (i / (months.length - 1)) * innerW;
  const y = (v) => P.t + (1 - v / niceMax) * innerH;

  return (
    <div style={styles.chartWrap}>
      <svg viewBox={`0 0 ${W} ${H}`} style={styles.svg}>
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={P.l} y1={y(t)} x2={W - P.r} y2={y(t)} stroke="#21314f" strokeDasharray="4 4" />
            <text x={P.l - 10} y={y(t) + 4} fill="#9fb1cf" textAnchor="end" fontSize="11">{eur(t)}</text>
          </g>
        ))}

        {months.map((m, i) => (
          <text key={m} x={x(i)} y={H - 24} fill="#9fb1cf" textAnchor="middle" fontSize="11">{m}</text>
        ))}

        {series.map((s) => {
          const d = s.values.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(v)}`).join(' ');
          return (
            <g key={s.key}>
              <path d={d} fill="none" stroke={s.color} strokeWidth="3" />
              {s.values.map((v, i) => (
                <circle key={`${s.key}-${i}`} cx={x(i)} cy={y(v)} r="3.8" fill={s.color} />
              ))}
            </g>
          );
        })}
      </svg>

      <div style={styles.chartLegend}>
        {series.map((s) => (
          <span key={s.key} style={styles.legend}><i style={{ ...styles.dot, background: s.color }} />{s.name}</span>
        ))}
      </div>
    </div>
  );
}

function Kpi({ label, value, accent }) {
  return (
    <div style={{ ...styles.kpi, borderColor: `${accent}66` }}>
      <div style={{ ...styles.kpiAccent, background: accent }} />
      <div style={styles.kpiValue}>{value}</div>
      <div style={styles.kpiLabel}>{label}</div>
    </div>
  );
}

function MiniKpi({ label, value }) {
  return (
    <div style={styles.miniKpi}>
      <div style={styles.miniKpiLabel}>{label}</div>
      <div style={styles.miniKpiValue}>{value}</div>
    </div>
  );
}

function ScenarioPill({ name, value, color }) {
  return (
    <div style={{ ...styles.pill, borderColor: `${color}88` }}>
      <span style={{ ...styles.pillDot, background: color }} />
      <span style={styles.pillName}>{name}</span>
      <strong style={styles.pillVal}>{value}</strong>
    </div>
  );
}

function LegendDot({ color, text }) {
  return <span style={styles.legend}><i style={{ ...styles.dot, background: color }} />{text}</span>;
}

function Th({ children }) { return <th style={styles.th}>{children}</th>; }
function Td({ children }) { return <td style={styles.td}>{children}</td>; }

function fmt(n) { return Number(n).toLocaleString('de-DE'); }
function pct(x) { return `${Math.round(x * 100)}%`; }
function eur(n) { return `€${Math.round(n).toLocaleString('de-DE')}`; }
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function scaleReturns(base100, factor) {
  return {
    downside: base100.downside * factor,
    base: base100.base * factor,
    upside: base100.upside * factor,
  };
}

const styles = {
  page: {
    maxWidth: 1320,
    margin: '0 auto',
    padding: '20px 16px 56px',
    fontFamily: 'Inter, system-ui, sans-serif',
    color: '#e2e8f0',
    background: 'radial-gradient(1200px 700px at 0% 0%, #1e1b4b 0%, #0b1024 45%, #050816 100%)',
    minHeight: '100vh',
  },
  header: {
    background: 'linear-gradient(135deg,#111b3f,#0a132b)',
    border: '1px solid #3b4e76',
    boxShadow: '0 10px 30px rgba(2,8,23,.35)',
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },
  brandRow: { display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' },
  logo: { width: 190, maxWidth: '55vw', height: 'auto', background: '#fff', borderRadius: 10, padding: '6px 10px', border: '1px solid #dbeafe' },
  sub: { margin: '8px 0 4px', color: '#cbd5e1', fontSize: 16 },
  dim: { margin: 0, color: '#93a2bc', fontSize: 13 },
  kpiRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit,minmax(185px,1fr))',
    gap: 10,
    marginBottom: 14,
  },
  kpiRow3: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 10, marginBottom: 10 },
  kpi: {
    position: 'relative',
    background: 'linear-gradient(180deg,#141f48,#0c1734)',
    border: '1px solid #2f4066',
    borderRadius: 14,
    padding: '14px 12px',
    overflow: 'hidden',
  },
  kpiAccent: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4 },
  kpiValue: { fontSize: 36, lineHeight: 1.1, fontWeight: 900, letterSpacing: '.3px' },
  kpiLabel: { marginTop: 4, fontSize: 12, color: '#93a2bc', fontWeight: 700 },

  card: {
    background: '#0b132a',
    border: '1px solid #22314e',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  cardGlow: {
    background: 'linear-gradient(180deg,#0b132a,#0b1430)',
    border: '1px solid #2a3c61',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  cardCyan: { background: 'linear-gradient(180deg,#0a1831,#0b162a)', border: '1px solid #1f5f70' },
  cardViolet: { background: 'linear-gradient(180deg,#151238,#0f132a)', border: '1px solid #4a3d7d' },

  h2: { margin: '0 0 8px', fontSize: 22 },
  h3: { margin: '10px 0 8px', fontSize: 15, color: '#cbd5e1' },
  p: { margin: '0 0 8px', color: '#cbd5e1' },
  list: { margin: 0, paddingLeft: 18, color: '#d6deea', display: 'grid', gap: 6 },
  statusCardGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 10 },
  statusCard: { background: 'linear-gradient(180deg,#121d3f,#0d1733)', border: '1px solid #30476f', borderRadius: 12, padding: 12 },
  statusTitle: { fontSize: 16, fontWeight: 900, marginBottom: 6 },
  statusMeaning: { fontSize: 13, color: '#d6deea', marginBottom: 8, lineHeight: 1.4 },
  statusImpact: { fontSize: 12, color: '#93c5fd', fontWeight: 700 },

  scenarioRow: { display: 'flex', gap: 10, flexWrap: 'wrap' },
  pill: { display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 999, background: '#101a36', border: '1px solid #334155' },
  pillDot: { width: 8, height: 8, borderRadius: 99, display: 'inline-block' },
  pillName: { color: '#cbd5e1', fontSize: 13 },
  pillVal: { fontSize: 14 },

  grid2: { display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit,minmax(380px,1fr))', marginBottom: 14 },
  segmentTopGrid: { display: 'grid', gridTemplateColumns: '1.6fr .9fr', gap: 10, alignItems: 'center' },
  innerKpiRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, margin: '10px 0 8px' },
  miniKpi: { background: '#121e3f', border: '1px solid #2b3e67', borderRadius: 12, padding: '10px 12px' },
  miniKpiLabel: { fontSize: 11, color: '#9fb1cf', fontWeight: 700 },
  miniKpiValue: { marginTop: 4, fontSize: 28, fontWeight: 900 },
  donutWrap: { display: 'grid', justifyItems: 'center', gap: 6 },
  donut: { width: 114, height: 114, borderRadius: '50%', padding: 10, boxShadow: 'inset 0 0 0 1px #22314e, 0 8px 16px rgba(2,8,23,.35)' },
  donutInner: { width: '100%', height: '100%', borderRadius: '50%', background: '#0b132a', display: 'grid', placeItems: 'center', fontWeight: 900, fontSize: 22, color: '#e2e8f0' },
  donutLabel: { fontSize: 11, color: '#9fb1cf', fontWeight: 700 },

  segmentBarWrap: { marginTop: 8, marginBottom: 8 },
  segmentLegend: { fontSize: 12, color: '#9fb1cf', marginBottom: 6, fontWeight: 700 },
  segmentBar: { height: 14, background: '#0f172a', border: '1px solid #243754', borderRadius: 999, overflow: 'hidden', display: 'flex' },
  segmentPart: { height: '100%' },
  legendRow: { display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 },
  legend: { fontSize: 12, color: '#bfd0ea', display: 'inline-flex', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 99, display: 'inline-block' },

  tags: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  tag: { background: '#1e293b', color: '#bfdbfe', border: '1px solid #334155', borderRadius: 999, fontSize: 12, padding: '5px 9px' },

  toolbar: { display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  toolbarGroup: { display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' },
  controlLabel: { fontSize: 12, color: '#93a2bc', fontWeight: 700 },
  btn: { background: '#0b132a', border: '1px solid #22314e', color: '#93a2bc', padding: '6px 10px', borderRadius: 999, fontWeight: 700, cursor: 'pointer' },
  btnActive: { background: '#6d28d9', border: '1px solid #8b5cf6', color: '#fff', padding: '6px 10px', borderRadius: 999, fontWeight: 700, cursor: 'pointer' },
  streamToggle: { background: '#0f1a37', border: '1px solid', borderRadius: 999, padding: '6px 10px', fontWeight: 700, cursor: 'pointer' },

  rowMuted: { opacity: 0.45 },
  tableWrap: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', fontSize: 12, color: '#bfdbfe', borderBottom: '1px solid #2c3e62', padding: '10px 8px', verticalAlign: 'top', whiteSpace: 'nowrap' },
  td: { fontSize: 13, color: '#dbe4f1', borderBottom: '1px solid #1f2d47', padding: '10px 8px', verticalAlign: 'top', lineHeight: 1.45 },

  chartWrap: { background: 'linear-gradient(180deg,#0f1b38,#0b1630)', border: '1px solid #2a3c61', borderRadius: 12, padding: 10 },
  svg: { width: '100%', height: 'auto', display: 'block' },
  chartLegend: { display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 10 },

  footer: { color: '#94a3b8', fontSize: 12, textAlign: 'center', marginTop: 14 },
};
