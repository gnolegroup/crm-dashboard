import TopBar from "@/components/TopBar";

const stats = [
  { label: "Total Contacts", value: "0", change: "—" },
  { label: "Open Deals", value: "0", change: "—" },
  { label: "Revenue (MTD)", value: "$0", change: "—" },
  { label: "Activities Today", value: "0", change: "—" },
];

export default function DashboardPage() {
  return (
    <>
      <TopBar title="Dashboard" subtitle="Welcome back" />
      <div className="flex-1 p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl border border-gray-200 p-5"
            >
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-3xl font-bold mt-1">{stat.value}</p>
              <p className="text-xs text-gray-400 mt-1">{stat.change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5 h-72 flex flex-col">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Recent Contacts</h3>
            <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
              No contacts yet
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5 h-72 flex flex-col">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Pipeline Overview</h3>
            <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
              No deals yet
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5 h-56 flex flex-col">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Upcoming Activities</h3>
          <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
            No activities scheduled
          </div>
        </div>
      </div>
    </>
  );
}
