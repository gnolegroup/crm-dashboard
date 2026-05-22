import TopBar from "@/components/TopBar";
import EmptyState from "@/components/EmptyState";

export default function DealsPage() {
  return (
    <>
      <TopBar title="Deals" subtitle="Track your pipeline" />
      <div className="flex-1 p-6">
        <div className="bg-white rounded-xl border border-gray-200 h-full">
          <EmptyState
            icon="💼"
            title="No deals yet"
            description="Create your first deal to start tracking your sales pipeline."
            action="Add Deal"
          />
        </div>
      </div>
    </>
  );
}
