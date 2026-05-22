import TopBar from "@/components/TopBar";
import EmptyState from "@/components/EmptyState";

export default function ReportsPage() {
  return (
    <>
      <TopBar title="Reports" subtitle="Analytics and insights" />
      <div className="flex-1 p-6">
        <div className="bg-white rounded-xl border border-gray-200 h-full">
          <EmptyState
            icon="📊"
            title="No reports yet"
            description="Reports will appear here once you have data in your CRM."
          />
        </div>
      </div>
    </>
  );
}
