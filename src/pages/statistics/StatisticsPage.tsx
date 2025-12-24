import { Layout } from '../../components/layout';
import { Card } from '../../components/ui';

export default function StatisticsPage() {
  return (
    <Layout title="Statistics">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Cases" value="12,456" trend="+234" trendUp />
        <StatCard title="Active Cases" value="1,234" trend="+56" trendUp />
        <StatCard title="Recovered" value="10,789" trend="+178" trendUp />
        <StatCard title="Deaths" value="433" trend="+5" trendUp={false} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Daily Cases Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily New Cases</h3>
          <div className="h-64">
            <SimpleBarChart data={dailyCasesData} />
          </div>
        </Card>

        {/* Test Results Distribution */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Test Results</h3>
          <div className="h-64 flex items-center justify-center">
            <DonutChart
              data={[
                { label: 'Negative', value: 8500, color: 'bg-green-500' },
                { label: 'Positive', value: 3500, color: 'bg-red-500' },
                { label: 'Pending', value: 456, color: 'bg-yellow-500' },
              ]}
            />
          </div>
        </Card>
      </div>

      {/* Regional Stats */}
      <Card className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cases by Region</h3>
        <div className="space-y-4">
          {regionData.map((region) => (
            <RegionBar key={region.name} {...region} />
          ))}
        </div>
      </Card>

      {/* Weekly Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <SummaryCard
          title="This Week"
          cases={1234}
          tests={5678}
          recoveries={890}
        />
        <SummaryCard
          title="Last Week"
          cases={1100}
          tests={5200}
          recoveries={780}
        />
        <SummaryCard
          title="Monthly Avg"
          cases={1050}
          tests={4800}
          recoveries={820}
        />
      </div>
    </Layout>
  );
}

// Stat Card
function StatCard({
  title,
  value,
  trend,
  trendUp,
}: {
  title: string;
  value: string;
  trend: string;
  trendUp: boolean;
}) {
  return (
    <Card padding="sm">
      <p className="text-xs sm:text-sm text-gray-500">{title}</p>
      <p className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">{value}</p>
      <p className={`text-xs sm:text-sm mt-1 ${trendUp ? 'text-red-600' : 'text-green-600'}`}>
        {trend} from yesterday
      </p>
    </Card>
  );
}

// Simple Bar Chart
const dailyCasesData = [
  { day: 'Mon', value: 120 },
  { day: 'Tue', value: 150 },
  { day: 'Wed', value: 180 },
  { day: 'Thu', value: 140 },
  { day: 'Fri', value: 200 },
  { day: 'Sat', value: 170 },
  { day: 'Sun', value: 130 },
];

function SimpleBarChart({ data }: { data: { day: string; value: number }[] }) {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="flex items-end justify-between h-full gap-2 px-2 pb-6">
      {data.map((item) => (
        <div key={item.day} className="flex-1 flex flex-col items-center">
          <div className="w-full flex flex-col items-center justify-end h-48">
            <div
              className="w-full max-w-[40px] bg-blue-500 rounded-t-lg transition-all hover:bg-blue-600"
              style={{ height: `${(item.value / maxValue) * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">{item.day}</p>
          <p className="text-xs font-medium text-gray-700">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

// Donut Chart
function DonutChart({
  data,
}: {
  data: { label: string; value: number; color: string }[];
}) {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="flex items-center gap-8">
      {/* Chart placeholder */}
      <div className="relative w-32 h-32">
        <svg viewBox="0 0 36 36" className="w-full h-full">
          {data.map((item, idx) => {
            const prevPercent = data.slice(0, idx).reduce((sum, d) => sum + (d.value / total) * 100, 0);
            const percent = (item.value / total) * 100;
            const strokeColor = item.color.replace('bg-', 'stroke-').replace('-500', '-500');
            return (
              <circle
                key={item.label}
                className={strokeColor}
                strokeWidth="3"
                fill="transparent"
                r="16"
                cx="18"
                cy="18"
                style={{
                  strokeDasharray: `${percent} ${100 - percent}`,
                  strokeDashoffset: 25 - prevPercent,
                  stroke: item.color.includes('green') ? '#22c55e' : item.color.includes('red') ? '#ef4444' : '#eab308',
                }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl font-bold text-gray-900">{total.toLocaleString()}</p>
            <p className="text-xs text-gray-500">Total</p>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${item.color}`} />
            <div>
              <p className="text-sm font-medium text-gray-900">{item.label}</p>
              <p className="text-xs text-gray-500">{item.value.toLocaleString()} ({Math.round((item.value / total) * 100)}%)</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Region data
const regionData = [
  { name: 'Tashkent', cases: 4500, percentage: 36 },
  { name: 'Samarkand', cases: 2200, percentage: 18 },
  { name: 'Bukhara', cases: 1800, percentage: 14 },
  { name: 'Fergana', cases: 1500, percentage: 12 },
  { name: 'Other', cases: 2456, percentage: 20 },
];

function RegionBar({ name, cases, percentage }: { name: string; cases: number; percentage: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-gray-700">{name}</span>
        <span className="text-gray-500">{cases.toLocaleString()} cases</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-500 rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

// Summary Card
function SummaryCard({
  title,
  cases,
  tests,
  recoveries,
}: {
  title: string;
  cases: number;
  tests: number;
  recoveries: number;
}) {
  return (
    <Card>
      <h4 className="font-semibold text-gray-900 mb-4">{title}</h4>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-500">New Cases</span>
          <span className="font-medium text-red-600">{cases.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Tests</span>
          <span className="font-medium text-blue-600">{tests.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Recoveries</span>
          <span className="font-medium text-green-600">{recoveries.toLocaleString()}</span>
        </div>
      </div>
    </Card>
  );
}
