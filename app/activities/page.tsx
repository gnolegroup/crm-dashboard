import TopBar from "@/components/TopBar";
import EmptyState from "@/components/EmptyState";

export default function ActivitiesPage() {
  return (
    <>
      <TopBar title="Activities" subtitle="Calls, meetings, and tasks" />
      <div className="flex-1 p-6">
        <div className="bg-white rounded-xl border border-gray-200 h-full">
          <EmptyState
            icon="📅"
            title="No activities yet"
            description="Log calls, meetings, and tasks to keep track of your work."
            action="Log Activity"
          />
        </div>
      </div>
    </>
  );
}
