import { Fragment, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CircleDollarSign,
  Gauge,
  Layers,
  Menu,
  Radio,
  Shield,
  X,
} from "lucide-react";
import { correlations, correlationAssets } from "../data/correlations";
import { currencyExposure, exposureTotals } from "../data/currencyExposure";
import { fxRates } from "../data/fxRates";
import { assetClasses, periods, pnlCurve, portfolioPerformance } from "../data/portfolioPerformance";
import { ohlcSeries, volatilitySeries } from "../data/volatility";
import {
  exampleWeeklyTradeNote,
  noTradeGates,
  recommendationScorecard,
  recommendationTiers,
  weeklyTradeOutput,
} from "../data/weeklyTradeDiscovery";
import { yieldCurve } from "../data/yieldCurve";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { researchHref } from "../i18n/messages.js";
import { useLocale } from "../i18n/LocaleContext.jsx";
import { Br3nCrest } from "./Br3nCrest";
import { Br3nRibbonMark } from "./Br3nRibbonMark";
import { CreditCollarFeed } from "./CreditCollarFeed";
import { LocaleSwitcher } from "./LocaleSwitcher.jsx";
import { PwaInstallPrompt } from "./PwaInstallPrompt";
import "./Br3nDashboard.css";

const periodLengths = {
  "1D": 24,
  "5D": 42,
  "1M": 70,
  "3M": 96,
  YTD: 124,
  "1Y": 160,
};

const navItems = [
  { id: "overview", key: "nav.overview", fallback: "Overview" },
  { id: "collars", key: "nav.collars", fallback: "Collars" },
  { id: "markets", key: "nav.markets", fallback: "Markets" },
  { id: "risk", key: "nav.risk", fallback: "Risk" },
  { id: "exposure", key: "nav.exposure", fallback: "Exposure" },
  { id: "signals", key: "nav.signals", fallback: "Signals" },
];

const metrics = [
  { labelKey: "dashboard.aum", label: "AUM monitored", value: "$2.84B", delta: "+4.8%", icon: CircleDollarSign },
  { labelKey: "dashboard.pnl", label: "Portfolio P&L", value: "$14.2M", delta: "+1.9%", icon: Activity },
  { labelKey: "dashboard.collarCandidates", label: "Collar candidates", value: "10", delta: "credit only", icon: Shield },
  { labelKey: "dashboard.hedgeRatio", label: "Hedge ratio", value: "64%", delta: "+3 pts", icon: Gauge },
];

export function Br3nDashboard() {
  const { t, locale } = useLocale();
  const reducedMotion = useReducedMotion();
  const [period, setPeriod] = useState("3M");
  const [assetClass, setAssetClass] = useState("FX");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [introElapsed, setIntroElapsed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      return undefined;
    }
    const timeout = window.setTimeout(() => setIntroElapsed(true), 720);
    return () => window.clearTimeout(timeout);
  }, [reducedMotion]);

  const loading = !reducedMotion && !introElapsed;

  const researchUrl = `${researchHref(import.meta.env.BASE_URL)}?lang=${encodeURIComponent(locale)}`;

  const closeSidebarOnMobile = () => {
    if (window.matchMedia("(max-width: 860px)").matches) {
      setSidebarOpen(false);
    }
  };

  const performanceData = useMemo(() => {
    const series = portfolioPerformance[assetClass] ?? portfolioPerformance.FX;
    return series.slice(-periodLengths[period]);
  }, [assetClass, period]);

  const volatilityData = useMemo(
    () => volatilitySeries.slice(-Math.min(periodLengths[period], volatilitySeries.length)),
    [period],
  );

  if (loading) {
    return <Br3nLoader />;
  }

  return (
    <div className="br3n-shell">
      <div className="br3n-ambient br3n-ambient--one" />
      <div className="br3n-ambient br3n-ambient--two" />

      <aside className={`br3n-sidebar ${sidebarOpen ? "is-open" : ""}`} id="dashboard-nav">
        <div className="br3n-brand">
          <Br3nCrest compact />
          <div>
            <div className="br3n-wordmark">{t("brand.wordmark", "BR3N")}</div>
            <div className="br3n-brandline">{t("brand.line", "Macro Labs")}</div>
          </div>
        </div>
        <LocaleSwitcher />
        <nav className="br3n-nav">
          {navItems.map((item, index) => (
            <a
              aria-current={index === 0 ? "page" : undefined}
              className={index === 0 ? "is-active" : ""}
              href={`#${item.id}`}
              key={item.id}
              onClick={closeSidebarOnMobile}
            >
              <span>0{index + 1}</span>
              {t(item.key, item.fallback)}
            </a>
          ))}
          <a href={researchUrl} onClick={closeSidebarOnMobile}>
            <span>07</span>
            {t("nav.research", "Research")}
          </a>
        </nav>
        <div className="br3n-sidebar-card">
          <Radio size={16} />
          <span>{t("disclosure.adapter", "Mock data · adapter-ready")}</span>
          <small>Bloomberg / Snowflake / FRED adapters can be mounted later behind the data layer.</small>
        </div>
      </aside>

      <button
        aria-controls="dashboard-nav"
        aria-expanded={sidebarOpen}
        aria-label={
          sidebarOpen
            ? t("nav.close", "Close dashboard navigation")
            : t("nav.open", "Open dashboard navigation")
        }
        className="br3n-mobile-toggle"
        onClick={() => setSidebarOpen((open) => !open)}
        type="button"
      >
        {sidebarOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      <main className="br3n-main">
        <motion.header
          animate={{ opacity: 1, y: 0 }}
          className="br3n-hero"
          initial={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="br3n-hero-brand">
              <Br3nCrest />
            </div>
            <p className="br3n-kicker">{t("brand.kicker", "Research · Regime · Risk")}</p>
            <h1>{t("hero.title", "Macro command for currency, risk, and capital decisions.")}</h1>
            <p className="br3n-hero-copy">
              {t(
                "hero.copy",
                "A luxury-grade finance cockpit for market oversight, credit-collar discovery, rates, volatility, drawdown, and hedge posture. Fast, intentional, and calm.",
              )}
            </p>
          </div>
          <div className="br3n-hero-right">
            <motion.div
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              className="br3n-ribbon-stage"
              initial={{ opacity: 0, rotate: -8, scale: 0.94 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <Br3nRibbonMark />
            </motion.div>
            <div className="br3n-hero-tape" aria-label={t("dashboard.marketOverview", "Market overview")}>
              {fxRates.slice(0, 4).map((rate) => (
                <motion.div className="br3n-tape-item" key={rate.pair} whileHover={{ y: -3 }}>
                  <span>{rate.pair}</span>
                  <strong>{formatSpot(rate.spot)}</strong>
                  <em className={rate.change >= 0 ? "is-positive" : "is-negative"}>
                    {rate.change >= 0 ? "+" : ""}
                    {rate.change.toFixed(2)}%
                  </em>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.header>

        <section className="br3n-controls" id="overview" tabIndex={-1}>
          <div className="br3n-filter-group">
            {periods.map((item) => (
              <button
                aria-pressed={period === item}
                className={period === item ? "is-active" : ""}
                key={item}
                onClick={() => setPeriod(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <div className="br3n-filter-group br3n-filter-group--asset">
            {assetClasses.map((item) => (
              <button
                aria-pressed={assetClass === item}
                className={assetClass === item ? "is-active" : ""}
                key={item}
                onClick={() => setAssetClass(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <motion.section
          animate={{ opacity: 1, y: 0 }}
          className="br3n-command-strip"
          initial={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div>
            <BarChart3 size={16} />
            <span>{t("dashboard.signalEngine", "Signal engine")}</span>
            <strong>{t("dashboard.collarsRanked", "Credit collars ranked")}</strong>
          </div>
          <div>
            <Activity size={16} />
            <span>{t("dashboard.dataset", "Dataset")}</span>
            <strong>{t("disclosure.mockData", "Mock data · no live feeds")}</strong>
          </div>
          <div>
            <Shield size={16} />
            <span>{t("dashboard.governance", "Governance")}</span>
            <strong>{t("disclosure.noExecution", "No execution surface · research only")}</strong>
          </div>
        </motion.section>

        <PwaInstallPrompt />

        <section className="br3n-grid br3n-grid--collars" id="collars">
          <CreditCollarFeed />
        </section>

        <section className="br3n-metric-grid">
          {metrics.map((metric, index) => (
            <MetricCard index={index} key={metric.labelKey} metric={metric} />
          ))}
        </section>

        <section className="br3n-grid br3n-grid--market" id="markets">
          <Panel className="br3n-panel--wide" eyebrow={t("dashboard.marketOverview", "Market overview")} title={`${assetClass} ${t("dashboard.performance", "performance")}`}>
            <AnimatePresence mode="wait">
              <motion.div
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(8px)" }}
                initial={{ opacity: 0, filter: "blur(8px)" }}
                key={`${assetClass}-${period}`}
                transition={{ duration: 0.35 }}
              >
                <ChartFrame height={330}>
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="br3nArea" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="rgba(255,255,255,0.34)" />
                        <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="label" hide />
                    <YAxis domain={["dataMin - 4", "dataMax + 4"]} hide />
                    <Tooltip content={<PremiumTooltip />} />
                    <Area dataKey="value" fill="url(#br3nArea)" stroke="#f8f8f2" strokeWidth={2.4} type="monotone" />
                    <Line dataKey="benchmark" dot={false} stroke="rgba(255,255,255,0.28)" strokeDasharray="4 6" strokeWidth={1.4} type="monotone" />
                  </AreaChart>
                </ChartFrame>
              </motion.div>
            </AnimatePresence>
          </Panel>

          <Panel eyebrow={t("dashboard.ohlc", "OHLC")} title={t("dashboard.eurUsdCandle", "EUR/USD candle tape")}>
            <CandleChart data={ohlcSeries.slice(-28)} />
          </Panel>
        </section>

        <section className="br3n-grid br3n-grid--three" id="rates">
          <Panel eyebrow={t("dashboard.fx", "Foreign exchange")} title={t("dashboard.fxRates", "FX rates")}>
            <div className="br3n-fx-list">
              {fxRates.map((rate) => (
                <motion.div className="br3n-fx-row" key={rate.pair} whileHover={{ x: 4 }}>
                  <span>{rate.pair}</span>
                  <strong>{formatSpot(rate.spot)}</strong>
                  <em className={rate.change >= 0 ? "is-positive" : "is-negative"}>
                    {rate.change >= 0 ? "+" : ""}
                    {rate.change.toFixed(2)}%
                  </em>
                </motion.div>
              ))}
            </div>
          </Panel>

          <Panel eyebrow={t("dashboard.rates", "Rates")} title={t("dashboard.yieldCurve", "Yield curve")}>
            <ChartFrame height={250}>
              <LineChart data={yieldCurve}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="tenor" stroke="rgba(255,255,255,0.34)" tickLine={false} />
                <YAxis hide />
                <Tooltip content={<PremiumTooltip />} />
                <Line dataKey="usd" dot={false} stroke="#f7f7f2" strokeWidth={2} type="monotone" />
                <Line dataKey="eur" dot={false} stroke="rgba(255,255,255,0.46)" strokeWidth={1.6} type="monotone" />
                <Line dataKey="gbp" dot={false} stroke="rgba(180,180,180,0.34)" strokeWidth={1.3} type="monotone" />
              </LineChart>
            </ChartFrame>
          </Panel>

          <Panel eyebrow={t("dashboard.volatility", "Volatility")} title={t("dashboard.realizedVsImplied", "Realized vs implied")}>
            <ChartFrame height={250}>
              <ComposedChart data={volatilityData}>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis dataKey="day" hide />
                <YAxis hide />
                <Tooltip content={<PremiumTooltip />} />
                <Bar dataKey="realized" fill="rgba(255,255,255,0.12)" radius={[3, 3, 0, 0]} />
                <Line dataKey="implied" dot={false} stroke="#f8f8f2" strokeWidth={2} type="monotone" />
              </ComposedChart>
            </ChartFrame>
          </Panel>
        </section>

        <section className="br3n-grid br3n-grid--risk" id="risk">
          <Panel eyebrow={t("dashboard.riskDashboard", "Risk dashboard")} title={t("dashboard.drawdownVar", "Drawdown / VaR / hedge posture")}>
            <div className="br3n-risk-stack">
              <RiskLine label={t("dashboard.maxDrawdown", "Max drawdown")} value="-4.8%" width="48%" />
              <RiskLine label={t("dashboard.varUtilization", "VaR utilization")} value="63%" width="63%" />
              <RiskLine label={t("dashboard.hedgeRatio", "Hedge ratio")} value="64%" width="64%" />
            </div>
            <ChartFrame height={220}>
              <AreaChart data={pnlCurve.slice(-periodLengths[period])}>
                <defs>
                  <linearGradient id="pnlGlow" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
                  </linearGradient>
                </defs>
                <XAxis dataKey="label" hide />
                <YAxis hide />
                <Tooltip content={<PremiumTooltip />} />
                <Area dataKey="pnl" fill="url(#pnlGlow)" stroke="#f8f8f2" strokeWidth={2} type="monotone" />
              </AreaChart>
            </ChartFrame>
          </Panel>

          <Panel eyebrow={t("dashboard.correlation", "Correlation")} title={t("dashboard.heatmap", "Cross-asset heatmap")}>
            <CorrelationHeatmap />
          </Panel>
        </section>

        <section className="br3n-grid br3n-grid--exposure" id="exposure">
          <Panel eyebrow={t("dashboard.exposure", "Exposure")} title={t("dashboard.currencyExposure", "Currency exposure")}>
            <ChartFrame height={300}>
              <BarChart data={currencyExposure} layout="vertical">
                <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.06)" />
                <XAxis hide type="number" />
                <YAxis axisLine={false} dataKey="currency" stroke="rgba(255,255,255,0.52)" tickLine={false} type="category" />
                <Tooltip content={<PremiumTooltip />} />
                <Bar dataKey="exposure" radius={[0, 5, 5, 0]}>
                  {currencyExposure.map((entry) => (
                    <Cell fill={entry.exposure > 20 ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.34)"} key={entry.currency} />
                  ))}
                </Bar>
              </BarChart>
            </ChartFrame>
          </Panel>

          <Panel eyebrow={t("dashboard.capitalAtWork", "Capital at work")} title={t("dashboard.exposureStructure", "Exposure structure")}>
            <div className="br3n-exposure-summary">
              <SummaryRow label={t("dashboard.grossExposure", "Gross exposure")} value={formatUsd(exposureTotals.gross)} />
              <SummaryRow label={t("dashboard.hedgedNotional", "Hedged notional")} value={formatUsd(exposureTotals.hedged)} />
              <SummaryRow label={t("dashboard.residualRisk", "Residual risk")} value={formatUsd(exposureTotals.residual)} />
            </div>
            <div className="br3n-metal-card">
              <Layers size={18} />
              <span>{t("dashboard.modularData", "Modular data architecture")}</span>
              <p>{t("dashboard.modularDataCopy", "Mock files are separated by FX, performance, exposure, rates, volatility, and correlations for live API replacement.")}</p>
            </div>
          </Panel>
        </section>

        <section className="br3n-grid br3n-grid--signals" id="signals">
          <Panel className="br3n-panel--wide" eyebrow={t("dashboard.weeklyTradeDiscovery", "Weekly trade discovery")} title={t("dashboard.bestFitSetup", "Best-fit setup workflow")}>
            <h3 className="br3n-signal-subhead">{t("dashboard.weightedScorecard", "Weighted scorecard")}</h3>
            <div className="br3n-signal-grid">
              {recommendationScorecard.map((metric) => (
                <motion.div className="br3n-signal-card" key={metric.id} whileHover={{ y: -3 }}>
                  <span>{metric.weight}</span>
                  <strong>{metric.label}</strong>
                  <p>{metric.description}</p>
                </motion.div>
              ))}
            </div>
          </Panel>

          <Panel eyebrow={weeklyTradeOutput.label} title={weeklyTradeOutput.title}>
            <div className="br3n-trade-note">
              <div>
                <span>{exampleWeeklyTradeNote.tier}</span>
                <strong>{exampleWeeklyTradeNote.score}/100</strong>
              </div>
              <h3>{exampleWeeklyTradeNote.setup}</h3>
              <p>{exampleWeeklyTradeNote.recommendation}</p>
            </div>
            <h3 className="br3n-signal-subhead">{t("dashboard.recommendationTiers", "Recommendation tiers")}</h3>
            <div className="br3n-tier-list">
              {recommendationTiers.map((tier) => (
                <span key={tier.id}>
                  <strong>{tier.name}</strong>
                  <small>{tier.score}</small>
                </span>
              ))}
            </div>
            <h3 className="br3n-signal-subhead">{t("dashboard.noTradeGates", "Hard no-trade gates")}</h3>
            <div className="br3n-gate-list">
              {noTradeGates.map((gate) => (
                <span key={gate}>{gate}</span>
              ))}
            </div>
          </Panel>
        </section>

        <footer className="br3n-page-disclaimer">
          {t(
            "disclosure.footer",
            "Research only. Delayed and mock data are used throughout this dashboard; nothing here is investment advice, trade execution, or a recommendation for any account.",
          )}
        </footer>
      </main>
    </div>
  );
}

function MetricCard({ metric, index }) {
  const { t } = useLocale();
  const Icon = metric.icon;
  return (
    <motion.article
      animate={{ opacity: 1, y: 0 }}
      className="br3n-metric"
      initial={{ opacity: 0, y: 18 }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      whileHover={{ y: -4 }}
    >
      <Icon size={18} />
      <span>{t(metric.labelKey, metric.label)}</span>
      <strong>{metric.value}</strong>
      <em>{metric.delta}</em>
    </motion.article>
  );
}

function Panel({ children, className = "", eyebrow, title }) {
  return (
    <motion.article className={`br3n-panel ${className}`} transition={{ duration: 0.25 }} whileHover={{ y: -2 }}>
      <div className="br3n-panel-head">
        <div>
          <span>{eyebrow}</span>
          <h2>{title}</h2>
        </div>
        <ArrowUpRight size={16} />
      </div>
      {children}
    </motion.article>
  );
}

function ChartFrame({ children, height }) {
  return (
    <div className="br3n-chart" style={{ height }}>
      <ResponsiveContainer height="100%" minHeight={240} width="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
}

function PremiumTooltip({ active, label, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="br3n-tooltip">
      <span>{label}</span>
      {payload.map((item) => (
        <strong key={item.dataKey}>
          {item.name || item.dataKey}: {typeof item.value === "number" ? item.value.toLocaleString() : item.value}
        </strong>
      ))}
    </div>
  );
}

function CandleChart({ data }) {
  const min = Math.min(...data.map((item) => item.low));
  const max = Math.max(...data.map((item) => item.high));
  const range = max - min;

  return (
    <div className="br3n-candles">
      {data.map((item) => {
        const high = ((max - item.high) / range) * 100;
        const low = ((max - item.low) / range) * 100;
        const open = ((max - item.open) / range) * 100;
        const close = ((max - item.close) / range) * 100;
        const top = Math.min(open, close);
        const height = Math.max(Math.abs(close - open), 2);
        const positive = item.close >= item.open;
        return (
          <div className="br3n-candle" key={item.session}>
            <span className="wick" style={{ top: `${high}%`, height: `${low - high}%` }} />
            <span
              className={`body ${positive ? "is-up" : "is-down"}`}
              style={{ top: `${top}%`, height: `${height}%` }}
              title={`O ${item.open} H ${item.high} L ${item.low} C ${item.close}`}
            />
          </div>
        );
      })}
    </div>
  );
}

function CorrelationHeatmap() {
  return (
    <div className="br3n-heatmap">
      <div />
      {correlationAssets.map((asset) => (
        <span className="axis" key={asset}>
          {asset}
        </span>
      ))}
      {correlations.map((row, rowIndex) => (
        <Fragment key={`${correlationAssets[rowIndex]}-row`}>
          <span className="axis" key={`${correlationAssets[rowIndex]}-axis`}>
            {correlationAssets[rowIndex]}
          </span>
          {row.map((value, columnIndex) => (
            <motion.span
              className="cell"
              key={`${rowIndex}-${columnIndex}`}
              style={{ background: heatColor(value) }}
              title={`${correlationAssets[rowIndex]} / ${correlationAssets[columnIndex]}: ${value}`}
              whileHover={{ scale: 1.08 }}
            >
              {value.toFixed(2)}
            </motion.span>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

function Br3nLoader() {
  return (
    <div aria-busy="true" aria-live="polite" className="br3n-loader" role="status">
      <motion.div
        animate={{ opacity: 1, scale: 1 }}
        className="br3n-loader-card"
        initial={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <Br3nCrest />
        <Br3nRibbonMark compact />
        <div className="br3n-loader-lines">
          <span />
          <span />
          <span />
        </div>
        <p>Synchronizing market intelligence</p>
      </motion.div>
    </div>
  );
}

function RiskLine({ label, value, width }) {
  return (
    <div className="br3n-risk-line">
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <i>
        <motion.b animate={{ width }} initial={{ width: "0%" }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
      </i>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="br3n-summary-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function heatColor(value) {
  const alpha = Math.min(0.85, 0.12 + Math.abs(value) * 0.62);
  return value >= 0 ? `rgba(245,245,240,${alpha})` : `rgba(120,126,138,${alpha})`;
}

function formatSpot(value) {
  return value > 10 ? value.toFixed(2) : value.toFixed(4);
}

function formatUsd(value) {
  return `$${(value / 1_000_000).toFixed(1)}M`;
}
