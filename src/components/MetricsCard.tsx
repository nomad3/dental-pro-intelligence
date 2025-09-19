interface MetricsCardProps {
  title: string;
  value: string;
  change?: string;
  trend?: "up" | "down";
  icon: string;
  subtitle?: string;
}

export function MetricsCard({ title, value, change, trend, icon, subtitle }: MetricsCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl">{icon}</div>
        {change && (
          <span className={`text-sm font-medium px-2 py-1 rounded-full ${
            trend === "up" 
              ? "text-green-700 bg-green-100" 
              : "text-red-700 bg-red-100"
          }`}>
            {change}
          </span>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        {subtitle && (
          <p className="text-xs text-gray-500">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
