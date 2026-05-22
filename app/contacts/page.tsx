import TopBar from "@/components/TopBar";
import EmptyState from "@/components/EmptyState";

export default function ContactsPage() {
  return (
    <>
      <TopBar title="Contacts" subtitle="Manage your contacts" />
      <div className="flex-1 p-6">
        <div className="bg-white rounded-xl border border-gray-200 h-full">
          <EmptyState
            icon="👤"
            title="No contacts yet"
            description="Add your first contact to start building your CRM."
            action="Add Contact"
          />
        </div>
      </div>
    </>
  );
}
