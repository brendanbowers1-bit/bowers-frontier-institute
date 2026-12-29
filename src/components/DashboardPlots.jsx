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

function ChartFrame({ children, height }) {
  return (
    <div className="br3n-chart" style={{ height }}>
      <ResponsiveContainer height="100%" width="100%">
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

export default function DashboardPlot({ kind, data, height }) {
  if (kind === "performance") {
    return (
      <ChartFrame height={height}>
        <AreaChart data={data}>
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
    );
  }

  if (kind === "yield") {
    return (
      <ChartFrame height={height}>
        <LineChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="tenor" stroke="rgba(255,255,255,0.34)" tickLine={false} />
          <YAxis hide />
          <Tooltip content={<PremiumTooltip />} />
          <Line dataKey="usd" dot={false} stroke="#f7f7f2" strokeWidth={2} type="monotone" />
          <Line dataKey="eur" dot={false} stroke="rgba(255,255,255,0.46)" strokeWidth={1.6} type="monotone" />
          <Line dataKey="gbp" dot={false} stroke="rgba(180,180,180,0.34)" strokeWidth={1.3} type="monotone" />
        </LineChart>
      </ChartFrame>
    );
  }

  if (kind === "volatility") {
    return (
      <ChartFrame height={height}>
        <ComposedChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
          <XAxis dataKey="day" hide />
          <YAxis hide />
          <Tooltip content={<PremiumTooltip />} />
          <Bar dataKey="realized" fill="rgba(255,255,255,0.12)" radius={[3, 3, 0, 0]} />
          <Line dataKey="implied" dot={false} stroke="#f8f8f2" strokeWidth={2} type="monotone" />
        </ComposedChart>
      </ChartFrame>
    );
  }

  if (kind === "pnl") {
    return (
      <ChartFrame height={height}>
        <AreaChart data={data}>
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
    );
  }

  if (kind === "exposure") {
    return (
      <ChartFrame height={height}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid horizontal={false} stroke="rgba(255,255,255,0.06)" />
          <XAxis hide type="number" />
          <YAxis axisLine={false} dataKey="currency" stroke="rgba(255,255,255,0.52)" tickLine={false} type="category" />
          <Tooltip content={<PremiumTooltip />} />
          <Bar dataKey="exposure" radius={[0, 5, 5, 0]}>
            {data.map((entry) => (
              <Cell fill={entry.exposure > 20 ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.34)"} key={entry.currency} />
            ))}
          </Bar>
        </BarChart>
      </ChartFrame>
    );
  }

  return null;
}
