export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-4">
      <span className="text-xl font-bold text-emerald-600">FinPilot AI</span>
      <a
        href="#"
        className="rounded-lg border border-emerald-600 px-4 py-2 text-sm font-medium text-emerald-600 hover:bg-emerald-50"
      >
        Login
      </a>
    </nav>
  );
}