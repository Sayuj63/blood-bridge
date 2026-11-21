import { ArrowRight, Check, ChevronDown, Download, ExternalLink, Info, ShieldCheck, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { cn } from "../../lib/cn";
import { BreakEvenChart, FundingBar, PnlChart } from "./charts";
import * as C from "./content";

const SECTION_IDS = C.TOC.map((t) => t.id);

/** `/business` — the team's business model and strategy document as a readable page. */
export default function BusinessPage() {
  const active = useActiveSection(SECTION_IDS);
  const chips = useRef<HTMLUListElement>(null);

  // Keep the active chip in view on small screens (horizontal scroll only).
  useEffect(() => {
    const list = chips.current;
    const chip = list?.querySelector<HTMLElement>(`[data-section="${active}"]`);
    if (!list || !chip) return;
    list.scrollTo({ left: chip.offsetLeft - list.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <Hero />

      {/* Section chips on small screens */}
      <nav aria-label="Sections" className="sticky top-14 z-30 -mx-4 mb-6 border-b border-line bg-canvas/95 backdrop-blur sm:-mx-6 lg:hidden">
        <ul ref={chips} className="relative flex gap-1.5 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] sm:px-6">
          {C.TOC.map((t) => (
            <li key={t.id} data-section={t.id} className="shrink-0">
              <a
                href={`#${t.id}`}
                className={cn(
                  "block rounded-full border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors",
                  active === t.id ? "border-accent bg-accent text-accent-ink" : "border-line bg-surface text-ink-muted hover:text-ink",
                )}
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] xl:gap-14">
        <aside className="hidden lg:block">
          <nav aria-label="Sections" className="sticky top-20">
            <p className="mb-3 text-[11px] font-semibold tracking-[0.14em] text-ink-faint uppercase">Contents</p>
            <ol className="space-y-0.5 border-l border-line">
              {C.TOC.map((t, i) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className={cn(
                      "-ml-px flex gap-2 border-l-2 py-1 pl-3 text-sm transition-colors",
                      active === t.id ? "border-accent font-semibold text-accent" : "border-transparent text-ink-muted hover:text-ink",
                    )}
                  >
                    <span className="w-5 shrink-0 tabular-nums text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="min-w-0 space-y-20 sm:space-y-24">
          <Summary />
          <Problem />
          <Solution />
          <Model />
          <Customers />
          <Revenue />
          <Market />
          <Costs />
          <UnitEconomics />
          <Financials />
          <Roi />
          <Gtm />
          <Partners />
          <Transport />
          <Competition />
          <Trust />
          <Swot />
          <Impact />
          <Pilot />
          <Mvp />
          <JudgeQa />
          <Pitch />
          <References />
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────────── sections ───────────────────────────── */

function Hero() {
  return (
    <header className="py-10 sm:py-14">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-surface-3 px-3 py-1 text-xs font-semibold text-accent">Business model & strategy</span>
        <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-muted">{C.META.stage}</span>
      </div>
      <h1 className="mt-5 max-w-4xl text-[clamp(2.1rem,1.2rem+3.6vw,4rem)] leading-[1.02] font-bold tracking-tight text-balance">
        Blood Bridge sells the coordination, <span className="text-accent">never the blood.</span>
      </h1>
      <p className="mt-5 max-w-2xl text-base text-ink-muted sm:text-lg">
        {C.META.tagline} An asset-light B2B and B2G SaaS platform that helps hospitals and licensed blood centres prevent shortages, cut avoidable
        expiry and coordinate safe redistribution — starting in {C.META.market}.
      </p>
      <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-muted">
        <div className="flex gap-1.5">
          <dt className="font-semibold text-ink">Industry</dt>
          <dd>{C.META.industry}</dd>
        </div>
      </dl>
      <div className="mt-7 flex flex-wrap gap-2.5">
        <a href="#pitch" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink hover:bg-accent-hover">
          60-second pitch <ArrowRight className="size-4" aria-hidden />
        </a>
        <a href="#qa" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold hover:bg-surface-2">
          Judge Q&A
        </a>
        <a
          href="/blood-bridge-business-model.pdf"
          download
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold hover:bg-surface-2"
        >
          <Download className="size-4" aria-hidden /> Full PDF
        </a>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {C.HEADLINE_METRICS.map((m) => (
          <li key={m.label} className="rounded-(--radius-panel) border border-line bg-surface p-4 shadow-panel">
            <p className="text-xs font-medium text-ink-muted">{m.label}</p>
            <p className="mt-1.5 text-2xl font-bold tracking-tight tabular-nums text-ink">{m.value}</p>
            <p className="mt-1 text-xs text-ink-faint">{m.note}</p>
          </li>
        ))}
      </ul>
      <Assumption className="mt-4">All pricing, projections and targets on this page are illustrative assumptions that still need institutional and commercial validation.</Assumption>
    </header>
  );
}

function Summary() {
  return (
    <Section id="summary" n={1} title="Executive summary" lead="A blood inventory intelligence and inter-centre coordination platform.">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-4 text-[15px] leading-relaxed text-ink-muted">
          <p>
            India collected roughly enough blood to meet its estimated national requirement in 2024–25 — yet regional shortages, uneven distribution, component
            expiry and operational inefficiency remain. Blood Bridge closes the gap between where blood is and where it is needed, by connecting participating
            institutions through one coordination platform.
          </p>
          <Callout tone="accent" icon={<ShieldCheck aria-hidden />} title="Blood Bridge does not sell blood.">
            It monetises the technology and infrastructure that helps healthcare institutions use donated blood more efficiently.
          </Callout>
        </div>
        <Panel title="What the platform focuses on">
          <CheckList items={C.SUMMARY_FOCUS} />
        </Panel>
      </div>
    </Section>
  );
}

function Problem() {
  return (
    <Section
      id="problem"
      n={2}
      title="The problem"
      lead="India's blood challenge isn't only too few donations — it's fragmented visibility, manual coordination and avoidable expiry. One hospital can be short while a nearby centre holds suitable surplus about to expire."
    >
      <ul className="grid gap-3 sm:grid-cols-3">
        {C.VALIDATION.map((v) => (
          <li key={v.label} className="rounded-(--radius-panel) border border-line bg-surface-2 p-5">
            <p className="text-3xl font-bold tracking-tight text-accent tabular-nums">{v.value}</p>
            <p className="mt-2 text-sm text-ink-muted">{v.label}</p>
          </li>
        ))}
      </ul>
      <Panel title="Operational challenges today" className="mt-4">
        <Chips items={C.PROBLEMS} />
      </Panel>
      <Assumption className="mt-4">
        These findings show the problem is real. Customer interviews and pilots are still required to prove demand for Blood Bridge specifically.
      </Assumption>
    </Section>
  );
}

function Solution() {
  return (
    <Section
      id="solution"
      n={3}
      title="Proposed solution"
      lead="An intelligence and coordination layer over existing blood bank systems, hospitals and authorised transport — complementing e-RaktKosh, not replacing it."
    >
      <ol className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {C.MODULES.map((m, i) => (
          <li key={m.title} className="flex flex-col rounded-(--radius-panel) border border-line bg-surface p-5 shadow-panel">
            <p className="text-xs font-semibold tracking-wide text-accent uppercase">Module {i + 1}</p>
            <h3 className="mt-1 text-base font-semibold">{m.title}</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
              {m.items.map((it) => (
                <li key={it} className="flex gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden />
                  {it}
                </li>
              ))}
            </ul>
            {m.note ? <p className="mt-auto pt-4 text-xs text-ink-faint italic">{m.note}</p> : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Model() {
  return (
    <Section id="model" n={4} title="Business model" lead="HealthTech, B2B SaaS and B2G. Asset-light and subscription-led.">
      <DataTable table={C.OVERVIEW} />
      <h3 className="mt-12 mb-4 text-lg font-semibold">Business model canvas</h3>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {C.CANVAS.map((b) => (
          <div
            key={b.title}
            className={cn(
              "rounded-(--radius-panel) border p-5",
              b.span === "wide" ? "border-accent/40 bg-surface-3 md:col-span-2 xl:col-span-1 xl:row-span-2" : "border-line bg-surface",
            )}
          >
            <h4 className={cn("text-sm font-semibold", b.span === "wide" && "text-accent")}>{b.title}</h4>
            <ul className="mt-3 space-y-1 text-sm text-ink-muted">
              {b.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            {b.note ? <p className="mt-3 text-xs text-ink-faint italic">{b.note}</p> : null}
          </div>
        ))}
      </div>
    </Section>
  );
}

function Customers() {
  return (
    <Section id="customers" n={5} title="Customer segments" lead="Hospitals and licensed blood centres first; chains and government networks next.">
      <div className="grid gap-3 lg:grid-cols-2">
        {C.SEGMENTS.map((s, i) => (
          <article key={s.title} className={cn("rounded-(--radius-panel) border border-line bg-surface p-5 shadow-panel", i === 0 && "lg:col-span-2")}>
            <div className="flex items-baseline gap-2">
              <h3 className="text-base font-semibold">{s.title}</h3>
              {i === 0 ? <span className="rounded-full bg-surface-3 px-2 py-0.5 text-[11px] font-semibold text-accent">Primary</span> : null}
            </div>
            <p className="mt-1 text-sm text-ink-muted">{s.blurb}</p>
            <div className={cn("mt-4 grid gap-4", s.groups.length > 1 && "sm:grid-cols-2", s.groups.length > 2 && "lg:grid-cols-3")}>
              {s.groups.map((g) => (
                <div key={g.label}>
                  <p className="mb-2 text-[11px] font-semibold tracking-[0.12em] text-ink-faint uppercase">{g.label}</p>
                  <Chips items={g.items} small />
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
      <h3 className="mt-12 mb-4 text-lg font-semibold">Stakeholder map</h3>
      <DataTable table={C.STAKEHOLDERS} />
    </Section>
  );
}

function Revenue() {
  return (
    <Section id="revenue" n={6} title="Revenue model & pricing" lead="Recurring subscriptions, plus implementation, licensing and maintenance services.">
      <div className="grid gap-4 lg:grid-cols-3">
        {C.PLANS.map((p) => (
          <article
            key={p.name}
            className={cn(
              "relative flex flex-col rounded-(--radius-panel) border bg-surface p-6 shadow-panel",
              p.featured ? "border-accent ring-1 ring-accent" : "border-line",
            )}
          >
            {p.featured ? (
              <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-0.5 text-[11px] font-semibold text-accent-ink">Most hospitals</span>
            ) : null}
            <h3 className="text-lg font-semibold">{p.name}</h3>
            <p className="text-sm text-ink-muted">{p.who}</p>
            <p className="mt-4">
              <span className="text-4xl font-bold tracking-tight tabular-nums">{p.monthly}</span>
              <span className="text-sm text-ink-muted"> / month</span>
            </p>
            <p className="mt-1 text-xs text-ink-faint">{p.annual}</p>
            <CheckList items={p.features} className="mt-5" />
          </article>
        ))}
      </div>
      <Assumption className="mt-4">
        Proposed pricing, excluding taxes, custom integrations and physical transport. Mandatory safety controls, security, transfer approvals and audit are in every plan.
      </Assumption>

      <h3 className="mt-12 mb-4 text-lg font-semibold">Plan comparison</h3>
      <DataTable table={C.PLAN_COMPARISON} highlightCol={2} />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 text-lg font-semibold">One-time implementation fees</h3>
          <DataTable table={C.IMPLEMENTATION_FEES} />
          <p className="mt-3 text-sm text-ink-muted">
            Covers institutional verification, configuration, API integration, data mapping, staff training, accounts, workflow testing, security setup and onboarding.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-semibold">On-premise licensing</h3>
          <DataTable table={C.LICENSING} />
          <p className="mt-3 text-sm text-ink-muted">
            Example: ₹5,00,000 licence + ₹1,00,000 (20%) annual maintenance. Higher upfront revenue, but lower recurring revenue and more maintenance complexity.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-semibold">Government contracts</h3>
          <DataTable table={C.GOV_CONTRACTS} />
          <p className="mt-3 text-sm text-ink-muted">Contingent on demonstrated value, procurement eligibility and institutional approvals.</p>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-semibold">Hardware & logistics technology</h3>
          <Chips items={C.HARDWARE} />
        </div>
      </div>

      <div className="mt-12 rounded-(--radius-panel) border border-accent/30 bg-surface-3 p-6">
        <h3 className="text-lg font-semibold text-accent">Ethical monetisation policy</h3>
        <p className="mt-1 text-sm text-ink-muted">Revenue comes from software, implementation, maintenance and institutional services. Blood Bridge will never:</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {C.ETHICS_NEVER.map((e) => (
            <li key={e} className="flex items-start gap-2 text-sm font-medium">
              <X className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              {e}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function Market() {
  return (
    <Section id="market" n={7} title="Market size" lead="Assumes ₹5,000 average monthly subscription, i.e. ₹60,000 per centre per year.">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,22rem)_1fr]">
        <div className="relative mx-auto aspect-square w-full max-w-[22rem]" aria-hidden>
          <div className="absolute inset-0 grid place-items-start justify-center rounded-full bg-surface-3 pt-[8%]">
            <span className="text-center text-xs font-semibold text-accent">TAM · ₹26.99 Cr</span>
          </div>
          <div className="absolute inset-[22%] grid place-items-start justify-center rounded-full bg-accent/25 pt-[9%]">
            <span className="text-center text-xs font-semibold text-accent">SAM · ₹9 Cr</span>
          </div>
          <div className="absolute inset-[40%] grid place-items-center rounded-full bg-accent">
            <span className="text-center text-xs leading-tight font-bold text-accent-ink">
              SOM
              <br />
              ₹90 L
            </span>
          </div>
        </div>
        <ul className="space-y-3">
          {C.MARKET.map((m) => (
            <li key={m.key} className="grid grid-cols-[4rem_1fr] gap-4 rounded-(--radius-panel) border border-line bg-surface p-4 sm:grid-cols-[4.5rem_8rem_1fr] sm:items-center">
              <span className="text-lg font-bold text-accent">{m.key}</span>
              <div>
                <p className="text-xl font-bold tabular-nums">{m.value}</p>
                <p className="text-xs text-ink-faint">{m.centres} centres</p>
              </div>
              <p className="col-span-2 text-sm text-ink-muted sm:col-span-1">{m.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <Panel title="Future expansion (needs separate validation, not counted in TAM)" className="mt-6">
        <Chips items={C.EXPANSION} />
      </Panel>
    </Section>
  );
}

function Costs() {
  return (
    <Section id="costs" n={8} title="Cost structure" lead="A ₹10 lakh pilot build, ₹2.5 lakh fixed monthly running cost, and ₹1,000 per paying centre.">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 text-lg font-semibold">Initial product development</h3>
          <DataTable table={C.DEV_COSTS} />
          <p className="mt-3 text-xs text-ink-faint">A pilot-development estimate, not a nationwide production budget.</p>
        </div>
        <div className="space-y-6">
          <div>
            <h3 className="mb-4 text-lg font-semibold">Monthly operating expenses</h3>
            <DataTable table={C.OPEX} />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Variable cost per centre</h3>
            <DataTable table={C.VARIABLE} />
          </div>
        </div>
      </div>
      <h3 className="mt-12 mb-2 text-lg font-semibold">Transportation: who pays for what</h3>
      <p className="mb-4 text-sm text-ink-muted">Blood Bridge owns no vehicles and employs no transport staff at the start.</p>
      <DataTable table={C.TRANSPORT_RESPONSIBILITY} />
    </Section>
  );
}

function UnitEconomics() {
  return (
    <Section id="unit-economics" n={9} title="Unit economics & break-even" lead="80% contribution margin per centre; operating break-even at about 63 paying centres.">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {C.UNIT_ECONOMICS.map((u) => (
          <li key={u.label} className="rounded-(--radius-panel) border border-line bg-surface p-4">
            <p className="text-xs text-ink-muted">{u.label}</p>
            <p className="mt-1 text-xl font-bold tabular-nums">{u.value}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h3 className="mb-4 text-lg font-semibold">Customer acquisition cost</h3>
          <DataTable table={C.CAC} />
          <div className="mt-4 space-y-2 rounded-(--radius-panel) border border-line bg-surface-2 p-4 text-sm">
            <Formula label="CAC payback" expr="₹20,000 ÷ ₹4,000" result="5 months" />
            <Formula label="3-year LTV" expr="₹1,80,000 − ₹36,000" result="₹1,44,000" />
            <Formula label="Break-even" expr="₹2,50,000 ÷ ₹4,000" result="62.5 → 63 centres" />
          </div>
        </div>
        <Panel title="Monthly profit by paying centres">
          <BreakEvenChart data={C.BREAK_EVEN_POINTS} />
          <p className="mt-2 text-xs text-ink-faint">Fixed costs held at ₹2.5 lakh/month for illustration; they will rise with scale.</p>
        </Panel>
      </div>
    </Section>
  );
}

function Financials() {
  return (
    <Section id="financials" n={10} title="Three-year projections" lead="25 → 75 → 150 paying centres. First operating profit projected in Year 3.">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel title="Revenue vs expenses (₹ lakh)">
          <PnlChart data={C.PNL} />
        </Panel>
        <div className="space-y-3">
          {C.PNL.map((y) => (
            <div key={y.year} className="rounded-(--radius-panel) border border-line bg-surface p-4">
              <div className="flex items-baseline justify-between">
                <p className="font-semibold">{y.year}</p>
                <p className={cn("text-lg font-bold tabular-nums", y.profit >= 0 ? "text-ok" : "text-accent")}>
                  {y.profit >= 0 ? "+" : "−"}₹{Math.abs(y.profit)}L
                </p>
              </div>
              <p className="mt-1 text-xs text-ink-muted">
                Revenue ₹{y.revenue}L · Expenses ₹{y.expenses}L · Year-end ARR ₹{y.arr}L
              </p>
            </div>
          ))}
          <p className="text-xs text-ink-faint">
            Cumulative operating loss by end of Year 3: ₹12.24 lakh; ₹22.24 lakh including initial development. Operating profit is not the same as recovering the investment.
          </p>
        </div>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 text-lg font-semibold">Growth targets</h3>
          <DataTable table={C.GROWTH} />
        </div>
        <div>
          <h3 className="mb-4 text-lg font-semibold">Expenses</h3>
          <DataTable table={C.EXPENSES_BY_YEAR} />
        </div>
      </div>
      <Assumption className="mt-4">
        Assumes ₹20,000 implementation revenue per new centre, no net churn and gradual onboarding. Government and hardware revenue excluded to avoid double-counting.
      </Assumption>
    </Section>
  );
}

function Roi() {
  return (
    <Section id="roi" n={11} title="Return on investment for hospitals" lead="Hospitals need a measurable reason to buy beyond social impact. A hypothetical Professional-plan hospital:">
      <div className="grid gap-6 lg:grid-cols-3">
        <div>
          <h3 className="mb-4 text-base font-semibold">Expiry scenario</h3>
          <DataTable table={C.ROI_SCENARIO} />
        </div>
        <div>
          <h3 className="mb-4 text-base font-semibold">Annual benefit</h3>
          <DataTable table={C.ROI_BENEFITS} />
        </div>
        <div>
          <h3 className="mb-4 text-base font-semibold">First-year investment</h3>
          <DataTable table={C.ROI_INVESTMENT} />
        </div>
      </div>
      <div className="mt-6 flex flex-col items-start gap-4 rounded-(--radius-panel) border border-line bg-surface p-6 shadow-panel sm:flex-row sm:items-center">
        <div className="shrink-0">
          <p className="text-xs font-medium text-ink-muted">Potential first-year ROI</p>
          <p className="text-5xl font-bold tracking-tight text-accent tabular-nums">30.2%</p>
        </div>
        <p className="text-sm text-ink-muted">
          (₹1,61,400 benefit − ₹1,23,988 investment) ÷ ₹1,23,988 = ₹37,412 net. The ₹800 is an assumed avoidable resource cost, not a blood price. Already-spent
          collection costs aren't automatically recoverable, and staff time saved may be capacity rather than cash — actual ROI must be validated with hospital data.
        </p>
      </div>
    </Section>
  );
}

function Gtm() {
  return (
    <Section id="gtm" n={12} title="Go-to-market" lead="Validate in Mumbai, convert pilots, then expand through connected hospital networks.">
      <ol className="relative grid gap-3 md:grid-cols-5">
        {C.PHASES.map((p, i) => (
          <li key={p.phase} className="relative rounded-(--radius-panel) border border-line bg-surface p-4">
            <span className="grid size-8 place-items-center rounded-full bg-accent text-sm font-bold text-accent-ink">{i + 1}</span>
            <p className="mt-3 text-xs font-semibold text-accent">{p.when}</p>
            <h3 className="mt-0.5 text-sm font-semibold">{p.title}</h3>
            <ul className="mt-2 space-y-1 text-xs text-ink-muted">
              {p.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-ink-faint">All milestones depend on pilot outcomes, funding, data access and institutional approval.</p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 text-lg font-semibold">Acquisition channels</h3>
          <DataTable table={C.CHANNELS} />
          <h3 className="mt-8 mb-4 text-lg font-semibold">Retention</h3>
          <Chips items={C.RETENTION} />
        </div>
        <Panel title="15-step sales funnel">
          <NumberedList items={C.FUNNEL} />
        </Panel>
      </div>
    </Section>
  );
}

function Partners() {
  return (
    <Section id="partners" n={13} title="Strategic partnerships" lead="Prospective partners and what each brings.">
      <DataTable table={C.PARTNERS} />
      <Panel title="Every partnership requires" className="mt-4">
        <Chips items={C.PARTNER_REQUIREMENTS} />
      </Panel>
    </Section>
  );
}

function Transport() {
  return (
    <Section id="transport" n={14} title="Transportation model" lead="Start with hospital-managed transport; add logistics partners once transfer demand is proven.">
      <div className="grid gap-3 lg:grid-cols-3">
        {C.TRANSPORT_MODELS.map((m, i) => (
          <article key={m.key} className={cn("rounded-(--radius-panel) border bg-surface p-5", i === 0 ? "border-accent ring-1 ring-accent" : "border-line")}>
            <p className="text-xs font-semibold text-accent">Model {m.key}</p>
            <h3 className="mt-0.5 text-base font-semibold">{m.title}</h3>
            <p className={cn("mt-2 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold", i === 0 ? "bg-accent text-accent-ink" : "bg-surface-2 text-ink-muted")}>
              {m.verdict}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div>
                <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-ink-faint uppercase">Pros</p>
                <ul className="space-y-1 text-ink-muted">
                  {m.pros.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-ink-faint uppercase">Cons</p>
                <ul className="space-y-1 text-ink-muted">
                  {m.cons.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
      <h3 className="mt-12 mb-4 text-lg font-semibold">Model comparison</h3>
      <DataTable table={C.TRANSPORT_COMPARISON} highlightCol={1} />
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Panel title="End-to-end transfer workflow">
          <NumberedList items={C.TRANSFER_WORKFLOW} />
        </Panel>
        <div className="space-y-6">
          <div>
            <h3 className="mb-4 text-lg font-semibold">Component transport conditions</h3>
            <DataTable table={C.TRANSPORT_CONDITIONS} />
            <p className="mt-2 text-xs text-ink-faint">The licensed institution applies the exact requirements for each component, package and procedure.</p>
          </div>
          <Panel title="Payment structure">
            <CheckList items={C.PAYMENT_STRUCTURE} />
          </Panel>
        </div>
      </div>
    </Section>
  );
}

function Competition() {
  return (
    <Section id="competition" n={15} title="Competition, USP & moat" lead="Others show stock. Blood Bridge recommends the safest feasible transfer.">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {C.COMPETITORS.map((c) => (
          <article key={c.name} className="rounded-(--radius-panel) border border-line bg-surface p-5">
            <h3 className="text-base font-semibold">{c.name}</h3>
            <p className="text-xs text-ink-faint">{c.kind}</p>
            <ul className="mt-3 space-y-1 text-sm text-ink-muted">
              {c.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <h3 className="mt-12 mb-4 text-lg font-semibold">Capability comparison</h3>
      <DataTable table={C.COMPETITIVE} highlightCol={3} />
      <p className="mt-2 text-xs text-ink-faint">Competitor capabilities must be independently verified before claiming exclusivity or superiority.</p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="rounded-(--radius-panel) border border-accent/30 bg-surface-3 p-6">
          <p className="text-xs font-semibold tracking-wide text-accent uppercase">Unique selling proposition</p>
          <p className="mt-2 text-xl leading-snug font-semibold text-balance">
            Turn fragmented inventory visibility into actionable, demand-aware and constraint-aware redistribution recommendations.
          </p>
          <Chips items={C.DIFFERENTIATORS} small className="mt-5" />
        </div>
        <Panel title="Example scenario">
          <ul className="space-y-2 text-sm">
            <li className="flex gap-3">
              <b className="w-24 shrink-0">Hospital A</b>
              <span className="text-ink-muted">12 units of the requested component; 4 near expiry</span>
            </li>
            <li className="flex gap-3">
              <b className="w-24 shrink-0">Hospital B</b>
              <span className="text-ink-muted">Only 2 units and an approved external request</span>
            </li>
            <li className="flex gap-3">
              <b className="w-24 shrink-0">Hospital C</b>
              <span className="text-ink-muted">8 units, no urgent requirement</span>
            </li>
          </ul>
          <p className="mt-4 text-sm text-ink-muted">
            Blood Bridge weighs actual stock, specs, reservations, source minimum reserve, shelf life, recipient demand, transport feasibility, eligibility and approvals — and
            proposes the most suitable option rather than just listing stock. Clinical suitability and release stay with authorised professionals.
          </p>
        </Panel>
      </div>

      <h3 className="mt-12 mb-2 text-lg font-semibold">Competitive moat</h3>
      <p className="mb-4 text-sm text-ink-muted">An interface or a basic prediction can be copied. Long-term advantage comes from:</p>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {C.MOAT.map((m) => (
          <li key={m.title} className="rounded-(--radius-panel) border border-line bg-surface p-5">
            <h4 className="font-semibold">{m.title}</h4>
            <p className="mt-1 text-sm text-ink-muted">{m.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Trust() {
  return (
    <Section id="trust" n={16} title="Regulation, ethics & cybersecurity" lead="Built to fail safely: if Blood Bridge is down or compromised, hospitals lose a convenience — not their ability to provide blood.">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {C.REGULATORY.map((r) => (
          <Panel key={r.title} title={r.title}>
            <CheckList items={r.items} />
          </Panel>
        ))}
      </div>
      <h3 className="mt-12 mb-4 text-lg font-semibold">Threats and mitigations</h3>
      <DataTable table={C.THREATS} />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Security architecture">
          <Chips items={C.SECURITY_ARCH} small />
        </Panel>
        <Panel title="Safe Mode — on an untrusted integration or incident">
          <NumberedList items={C.SAFE_MODE} />
        </Panel>
      </div>
      <Callout tone="neutral" icon={<Info aria-hidden />} title="Fail-safe by design" className="mt-6">
        The platform never directly controls blood refrigeration equipment. Licensed professionals decide clinical suitability; no algorithm authorises transfusion or releases blood.
      </Callout>
    </Section>
  );
}

function Swot() {
  const tone: Record<keyof typeof C.SWOT, string> = {
    Strengths: "border-ok/40 bg-ok-soft",
    Weaknesses: "border-warn/40 bg-warn-soft",
    Opportunities: "border-info/40 bg-info-soft",
    Threats: "border-accent/40 bg-surface-3",
  };
  return (
    <Section id="swot" n={17} title="SWOT & business risks" lead="The honest picture, with a mitigation for every risk.">
      <div className="grid gap-3 sm:grid-cols-2">
        {(Object.keys(C.SWOT) as (keyof typeof C.SWOT)[]).map((k) => (
          <div key={k} className={cn("rounded-(--radius-panel) border p-5", tone[k])}>
            <h3 className="text-base font-semibold">{k}</h3>
            <ul className="mt-3 space-y-1 text-sm text-ink-muted">
              {C.SWOT[k].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <h3 className="mt-12 mb-4 text-lg font-semibold">Risk register</h3>
      <DataTable table={C.RISKS} badgeCol={1} />
    </Section>
  );
}

function Impact() {
  return (
    <Section id="impact" n={18} title="Social impact & KPIs" lead="Intended benefits that still require outcome evaluation.">
      <div className="grid gap-3 md:grid-cols-2">
        {C.SDGS.map((s) => (
          <article key={s.goal} className="rounded-(--radius-panel) border border-line bg-surface p-5">
            <p className="text-xs font-bold text-accent">{s.goal}</p>
            <h3 className="text-base font-semibold">{s.title}</h3>
            <CheckList items={s.items} className="mt-3" />
          </article>
        ))}
      </div>
      <Assumption className="mt-4">A blood component recovered before expiry should not automatically be counted as a life saved.</Assumption>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <DataTable table={C.OPS_KPIS} />
        <DataTable table={C.BIZ_KPIS} />
      </div>
    </Section>
  );
}

function Pilot() {
  return (
    <Section id="pilot" n={19} title="Pilot plan & funding" lead="A ₹15 lakh ask for a six-month validation programme with 3–5 Mumbai centres.">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {C.PILOT.map((p) => (
          <li key={p.label} className="rounded-(--radius-panel) border border-line bg-surface p-4">
            <p className="text-xs text-ink-muted">{p.label}</p>
            <p className="mt-1 text-sm font-semibold">{p.value}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel title="Baseline measured before go-live">
          <CheckList items={C.PILOT_BASELINE} />
        </Panel>
        <Panel title="Proposed success targets">
          <ul className="divide-y divide-line">
            {C.PILOT_TARGETS.map((t) => (
              <li key={t.metric} className="flex items-center justify-between gap-3 py-2 text-sm">
                <span className="text-ink-muted">{t.metric}</span>
                <span className="font-bold text-accent tabular-nums">{t.target}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-ink-faint">Targets, not results. No expiry gain may come at the cost of more shortages or less safety.</p>
        </Panel>
      </div>

      <h3 className="mt-12 mb-4 text-lg font-semibold">Use of the ₹15 lakh</h3>
      <FundingBar items={C.FUNDING} />
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Callout tone="neutral" icon={<Info aria-hidden />} title="The ask covers validation, not full expansion">
          Base case through Year 2 needs ≈ ₹38.74 lakh before working capital: ₹10L development + ₹21.74L Year-1 loss + ₹7L Year-2 loss.
        </Callout>
        <Panel title="Funding sources — grants and pilots before equity">
          <Chips items={C.FUNDING_SOURCES} small />
        </Panel>
      </div>
    </Section>
  );
}

function Mvp() {
  return (
    <Section id="mvp" n={20} title="Hackathon MVP scope" lead="What this prototype covers, and what comes later. Simulated data is always labelled.">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {C.MVP_SCOPE.map((s, i) => (
          <article key={s.level} className={cn("rounded-(--radius-panel) border p-5", i === 0 ? "border-accent bg-surface-3" : "border-line bg-surface")}>
            <p className="text-xs font-bold text-accent">{s.level}</p>
            <h3 className="text-base font-semibold">{s.title}</h3>
            <ul className="mt-3 space-y-1 text-sm text-ink-muted">
              {s.items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm text-ink-muted">
        See it working:{" "}
        <Link to="/hospital" className="font-semibold text-accent hover:underline">
          Hospital
        </Link>{" "}
        ·{" "}
        <Link to="/bank" className="font-semibold text-accent hover:underline">
          Blood bank
        </Link>{" "}
        ·{" "}
        <Link to="/command" className="font-semibold text-accent hover:underline">
          Command
        </Link>{" "}
        ·{" "}
        <Link to="/ledger" className="font-semibold text-accent hover:underline">
          Audit ledger
        </Link>
      </p>
      <h3 className="mt-12 mb-4 text-lg font-semibold">Customer discovery questions</h3>
      <ol className="grid gap-x-6 gap-y-2 text-sm text-ink-muted sm:grid-cols-2">
        {C.DISCOVERY_QUESTIONS.map((q, i) => (
          <li key={q} className="flex gap-3">
            <span className="w-5 shrink-0 font-semibold text-ink-faint tabular-nums">{i + 1}</span>
            {q}
          </li>
        ))}
      </ol>
    </Section>
  );
}

function JudgeQa() {
  return (
    <Section id="qa" n={21} title="Judge questions & answers" lead={`${C.QA.length} hard questions, answered plainly.`}>
      <div className="divide-y divide-line overflow-hidden rounded-(--radius-panel) border border-line bg-surface">
        {C.QA.map((item, i) => (
          <details key={item.q} className="group">
            <summary className="flex cursor-pointer list-none items-start gap-3 px-5 py-4 hover:bg-surface-2 [&::-webkit-details-marker]:hidden">
              <span className="w-7 shrink-0 pt-0.5 text-xs font-bold text-accent tabular-nums">Q{i + 1}</span>
              <span className="flex-1 text-sm font-semibold">{item.q}</span>
              <ChevronDown className="mt-0.5 size-4 shrink-0 text-ink-faint transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <p className="px-5 pb-5 pl-[3.75rem] text-sm leading-relaxed text-ink-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

function Pitch() {
  return (
    <Section id="pitch" n={22} title="Pitch & final strategy">
      <div className="rounded-(--radius-panel) bg-accent p-6 text-accent-ink sm:p-8">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase opacity-80">60-second business model pitch</p>
        <div className="mt-4 space-y-3 text-[15px] leading-relaxed sm:text-base">
          {C.PITCH_60S.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 text-lg font-semibold">Pitch-deck metrics</h3>
          <DataTable table={C.PITCH_METRICS} />
          <p className="mt-2 text-xs text-ink-faint">Projected assumptions, not achieved traction.</p>
        </div>
        <div>
          <h3 className="mb-4 text-lg font-semibold">Final assessment</h3>
          <DataTable table={C.ASSESSMENT} />
        </div>
      </div>
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {C.STRATEGY.map((s) => (
          <Panel key={s.horizon} title={s.horizon}>
            <CheckList items={s.items} />
          </Panel>
        ))}
      </div>
      <Callout tone="accent" icon={<Info aria-hidden />} title="Biggest business challenge" className="mt-8">
        The organisation with the problem may not be the one willing to pay. The supplying centre gains less expiry, the receiving hospital gains availability, the patient gains
        timely access — but someone must fund the software and transport. That's why network-level enterprise subscriptions, where one buyer sets budgets and transfer policy across
        many centres, are likely stronger than single-hospital plans.
      </Callout>
      <div className="mt-8 rounded-(--radius-panel) border border-line bg-surface p-6 shadow-panel">
        <h3 className="text-lg font-semibold">Final positioning — Blood Bridge is:</h3>
        <ol className="mt-4 space-y-3">
          {C.POSITIONING.map((p, i) => (
            <li key={p} className="flex gap-3 text-sm sm:text-base">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-3 text-sm font-bold text-accent">{i + 1}</span>
              <span className="pt-0.5">{p}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-lg font-semibold text-accent">Connecting surplus to shortage, making every donation count.</p>
      </div>
    </Section>
  );
}

function References() {
  return (
    <Section id="references" n={23} title="Research & references">
      <div className="grid gap-6 sm:grid-cols-2">
        {C.REFERENCES.map((g) => (
          <div key={g.group}>
            <h3 className="mb-2 text-sm font-semibold">{g.group}</h3>
            <ul className="space-y-1.5 text-sm">
              {g.links.map((l) => (
                <li key={l.label}>
                  {l.href ? (
                    <a href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-ink-muted hover:text-accent hover:underline">
                      {l.label} <ExternalLink className="size-3" aria-hidden />
                    </a>
                  ) : (
                    <span className="text-ink-muted">{l.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Assumption className="mt-8">
        Confirm the latest official figures, competitor capabilities, regulatory requirements and API terms before presenting. All pricing, costs, market estimates, funding
        needs, ROI and projections are proposed assumptions — not confirmed contracts, validated clinical performance or actual revenue.
      </Assumption>
    </Section>
  );
}

/* ───────────────────────────── building blocks ───────────────────────────── */

function Section({ id, n, title, lead, children }: { id: string; n: number; title: string; lead?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 lg:scroll-mt-20">
      <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase tabular-nums">{String(n).padStart(2, "0")}</p>
      <h2 id={`${id}-title`} className="mt-1 text-[clamp(1.6rem,1.1rem+1.6vw,2.3rem)] leading-tight font-bold tracking-tight text-balance">
        {title}
      </h2>
      {lead ? <p className="mt-2 max-w-3xl text-[15px] text-ink-muted sm:text-base">{lead}</p> : null}
      <div className="mt-7 [&_.grid>*]:min-w-0">{children}</div>
    </section>
  );
}

function Panel({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-(--radius-panel) border border-line bg-surface p-5 shadow-panel", className)}>
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      {children}
    </div>
  );
}

function Chips({ items, small, className }: { items: readonly string[]; small?: boolean; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((it) => (
        <li key={it} className={cn("rounded-full border border-line bg-surface-2 text-ink", small ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm")}>
          {it}
        </li>
      ))}
    </ul>
  );
}

function CheckList({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("space-y-1.5 text-sm", className)}>
      {items.map((it) => (
        <li key={it} className="flex gap-2">
          <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
          <span className="text-ink-muted">{it}</span>
        </li>
      ))}
    </ul>
  );
}

function NumberedList({ items }: { items: readonly string[] }) {
  return (
    <ol className="space-y-2">
      {items.map((it, i) => (
        <li key={it} className="flex gap-3 text-sm">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-surface-3 text-[11px] font-bold text-accent tabular-nums">{i + 1}</span>
          <span className="pt-0.5 text-ink-muted">{it}</span>
        </li>
      ))}
    </ol>
  );
}

function DataTable({ table, highlightCol, badgeCol }: { table: C.Table; highlightCol?: number; badgeCol?: number }) {
  return (
    <div className="overflow-x-auto rounded-(--radius-panel) border border-line bg-surface">
      <table className="w-full min-w-[28rem] text-left text-sm">
        <thead>
          <tr className="border-b border-line bg-surface-2">
            {table.head.map((h, i) => (
              <th key={h} scope="col" className={cn("px-4 py-2.5 text-xs font-semibold text-ink-muted", i === highlightCol && "text-accent")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {table.rows.map((row, r) => (
            <tr key={String(row[0])} className={cn(r === table.totalRow && "bg-surface-2 font-semibold")}>
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={cn(
                    "px-4 py-2.5 align-top",
                    c === 0 ? "font-medium text-ink" : "text-ink-muted tabular-nums",
                    c === highlightCol && "bg-surface-3/50 font-semibold text-ink",
                    r === table.totalRow && "text-ink",
                  )}
                >
                  {c === badgeCol ? (
                    <span
                      className={cn(
                        "rounded-full px-2 py-0.5 text-[11px] font-semibold",
                        cell === "Critical" ? "bg-critical-soft text-critical" : "bg-warn-soft text-warn",
                      )}
                    >
                      {cell}
                    </span>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Callout({ tone, icon, title, children, className }: { tone: "accent" | "neutral"; icon: ReactNode; title: string; children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex gap-3 rounded-(--radius-panel) border p-5 [&>svg]:mt-0.5 [&>svg]:size-5 [&>svg]:shrink-0",
        tone === "accent" ? "border-accent/30 bg-surface-3 [&>svg]:text-accent" : "border-line bg-surface-2 [&>svg]:text-ink-muted",
        className,
      )}
    >
      {icon}
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <p className="mt-1 text-sm text-ink-muted">{children}</p>
      </div>
    </div>
  );
}

function Assumption({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex gap-2 text-xs text-ink-faint", className)}>
      <Info className="mt-px size-3.5 shrink-0" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

function Formula({ label, expr, result }: { label: string; expr: string; result: string }) {
  return (
    <p className="flex flex-wrap items-baseline justify-between gap-x-3">
      <span className="text-ink-muted">
        <b className="text-ink">{label}</b> {expr}
      </span>
      <span className="font-semibold text-accent tabular-nums">{result}</span>
    </p>
  );
}

/** The section nearest the top of the viewport, for the contents highlight. */
function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top);
          else visible.delete(e.target.id);
        }
        const first = ids.find((id) => visible.has(id));
        if (first) setActive(first);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [ids]);
  return active;
}
