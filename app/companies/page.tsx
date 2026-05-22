import TopBar from "@/components/TopBar";
import EmptyState from "@/components/EmptyState";

export default function CompaniesPage() {
  return (
    <>
      <TopBar title="Companies" subtitle="Manage your companies" />
      <div className="flex-1 p-6">
        <div className="bg-white rounded-xl border border-gray-200 h-full">
          <EmptyState
            icon="🏢"
            title="No companies yet"
            description="Add your first company to track accounts and deals."
            action="Add Company"
          />
        </div>
      </div>
    </>
  );
}
