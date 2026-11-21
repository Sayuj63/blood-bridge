import { Bar, CartesianGrid, ComposedChart, Legend, Line, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const ACCENT = "#b0122c";
const SOFT = "#e8a3ae";
const INK = "#42556a";
const GRID = "#e6e1dc";

const tick = { fontSize: 11, fill: "#6b7684" };
const tooltipStyle = { borderRadius: 10, border: `1px solid ${GRID}`, fontSize: 12 };

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Three-year revenue and expense bars with the operating result as a line (₹ lakh). */
export function PnlChart({ data }: { data: { year: string; revenue: number; expenses: number; profit: number }[] }) {
  return (
    <div className="h-72" role="img" aria-label="Revenue grows from ₹12.2 lakh to ₹82.5 lakh over three years, overtaking expenses in Year 3 for ₹16.5 lakh operating profit.">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 8, left: -14, bottom: 0 }} barCategoryGap="28%">
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="year" tick={tick} axisLine={false} tickLine={false} />
          <YAxis tick={tick} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => `₹${v}L`} cursor={{ fill: "rgb(0 0 0 / 0.03)" }} />
          <Legend wrapperStyle={{ fontSize: 12 }} iconType="circle" iconSize={8} />
          <ReferenceLine y={0} stroke={INK} strokeOpacity={0.4} />
          <Bar dataKey="revenue" name="Revenue" fill={ACCENT} radius={[6, 6, 0, 0]} isAnimationActive={false} />
          <Bar dataKey="expenses" name="Expenses" fill={SOFT} radius={[6, 6, 0, 0]} isAnimationActive={false} />
          <Line dataKey="profit" name="Operating profit" stroke={INK} strokeWidth={2} dot={{ r: 4, fill: INK }} isAnimationActive={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

/** Monthly operating profit against paying centres, crossing zero at ~63. */
export function BreakEvenChart({ data }: { data: { centres: number; profit: number }[] }) {
  return (
    <div className="h-64" role="img" aria-label="Monthly profit rises from a ₹2.1 lakh loss at 10 centres to ₹7.5 lakh profit at 250, breaking even near 63 centres.">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 8, right: 12, left: 4, bottom: 4 }}>
          <CartesianGrid stroke={GRID} vertical={false} />
          <XAxis dataKey="centres" type="number" domain={[0, 260]} ticks={[0, 50, 63, 100, 150, 200, 250]} tick={tick} axisLine={false} tickLine={false} />
          <YAxis tick={tick} axisLine={false} tickLine={false} tickFormatter={(v: number) => `${v / 100000}L`} width={36} />
          <Tooltip
            contentStyle={tooltipStyle}
            labelFormatter={(l) => `${l} paying centres`}
            formatter={(v) => [inr(Number(v)), "Monthly profit"]}
          />
          <ReferenceLine y={0} stroke={INK} strokeOpacity={0.5} />
          <ReferenceLine x={63} stroke={ACCENT} strokeDasharray="4 4" label={{ value: "Break-even", position: "insideTopLeft", fontSize: 11, fill: ACCENT }} />
          <Bar dataKey="profit" fill={SOFT} barSize={10} radius={[3, 3, 0, 0]} isAnimationActive={false} />
          <Line dataKey="profit" stroke={ACCENT} strokeWidth={2} dot={{ r: 3, fill: ACCENT }} isAnimationActive={false} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

const FUND_SHADES = ["#b0122c", "#c9404f", "#d96b77", "#e5949d", "#efbcc2", "#f6dde0"];

/** The ₹15 lakh pilot ask as one stacked bar with a legend. */
export function FundingBar({ items }: { items: { name: string; amount: number; pct: number }[] }) {
  return (
    <div className="rounded-(--radius-panel) border border-line bg-surface p-5 shadow-panel">
      <div className="flex h-5 overflow-hidden rounded-full" role="img" aria-label={items.map((i) => `${i.name} ${i.pct}%`).join(", ")}>
        {items.map((it, i) => (
          <div key={it.name} style={{ width: `${it.pct}%`, background: FUND_SHADES[i] }} />
        ))}
      </div>
      <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-2.5 text-sm">
            <span className="size-3 shrink-0 rounded-sm" style={{ background: FUND_SHADES[i] }} aria-hidden />
            <span className="flex-1 text-ink-muted">{it.name}</span>
            <span className="font-semibold tabular-nums">{inr(it.amount)}</span>
            <span className="w-9 text-right text-xs text-ink-faint tabular-nums">{it.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
