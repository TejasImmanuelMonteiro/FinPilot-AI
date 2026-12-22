import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SummaryCard from "@/components/SummaryCard";
import InsightCard from "@/components/InsightCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />

      <div className="mx-auto grid max-w-6xl gap-12 px-8 py-16 md:grid-cols-2 md:items-center">
        <Hero />

        <div className="space-y-4">
          <SummaryCard title="Available balance" amount={48500} color="text-gray-900" />
          <div className="grid grid-cols-2 gap-4">
            <SummaryCard title="Income" amount={75000} color="text-emerald-600" />
            <SummaryCard title="Expenses" amount={26500} color="text-red-500" />
          </div>
          <InsightCard message="You spent ₹2,400 on food delivery this month. Cutting it by 25% could free up about ₹600." />
        </div>
      </div>
    </main>
  );
}