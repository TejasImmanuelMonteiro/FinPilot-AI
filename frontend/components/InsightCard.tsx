type InsightCardProps = {
  message: string;
};

export default function InsightCard({ message }: InsightCardProps) {
  return (
    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
      <p className="text-sm font-semibold text-emerald-700">Smart insight</p>
      <p className="mt-1 text-gray-700">{message}</p>
    </div>
  );
}