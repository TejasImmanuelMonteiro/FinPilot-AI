type SummaryCardProps = {
  title: string;
  amount: number;
  color: string;
};

export default function SummaryCard({ title, amount, color }: SummaryCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`mt-1 text-2xl font-semibold ${color}`}>
        ₹{amount.toLocaleString("en-IN")}
      </p>
    </div>
  );
}