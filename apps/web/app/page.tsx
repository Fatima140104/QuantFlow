import { ArrowUpRight, Gauge, ShieldCheck, Sigma } from "lucide-react";
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@quantflow/ui";
import { ChartPlaceholder } from "../components/chart-placeholder";

const statCards = [
  {
    label: "Win Rate",
    value: "63.4%",
    delta: "+4.2%",
    icon: ShieldCheck
  },
  {
    label: "Max Drawdown",
    value: "-7.8%",
    delta: "Contained",
    icon: Gauge
  },
  {
    label: "Sharpe Ratio",
    value: "1.42",
    delta: "+0.19",
    icon: Sigma
  }
];

export default function DashboardPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-6 py-10">
      <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-3xl flex-col gap-3">
          <Badge variant="secondary">Financial Backtesting Engine</Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Strategy research with low-latency math and clean operational boundaries.
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Next.js dashboard, Nest.js execution API, Prisma time-series models, and a shared math core for
            indicators and PnL logic.
          </p>
        </div>
        <Button>
          Run Dummy Backtest
          <ArrowUpRight data-icon="inline-end" />
        </Button>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {statCards.map(({ label, value, delta, icon: Icon }) => (
          <Card key={label}>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <CardDescription>{label}</CardDescription>
                <CardTitle className="text-3xl">{value}</CardTitle>
              </div>
              <Icon className="text-primary" />
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{delta}</CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.8fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Equity Curve</CardTitle>
            <CardDescription>TradingView Lightweight Charts placeholder for equity and price overlays.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartPlaceholder />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Notes</CardTitle>
            <CardDescription>Current bootstrap assumptions for the engine runtime.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
            <p>OHLCV candles are modeled in PostgreSQL with a unique key on symbol, resolution, and timestamp.</p>
            <p>Heavy backtest loops are delegated to worker threads to keep the Nest event loop responsive.</p>
            <p>Shared packages isolate indicator math, UI primitives, DB schema, and repo-level tooling.</p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
