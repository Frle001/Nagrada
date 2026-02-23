export default function StatCard({
  title,
  value,
  color,
  icon,
}: any) {
  return (
    <div
      className="bg-white p-6 rounded-2xl shadow border"
      style={{ borderTop: `3px solid ${color}` }}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-4xl font-bold text-gray-800">{value}</p>
        </div>

        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}