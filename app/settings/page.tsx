import TopBar from "@/components/TopBar";

export default function SettingsPage() {
  return (
    <>
      <TopBar title="Settings" subtitle="Configure your CRM" />
      <div className="flex-1 p-6 space-y-4">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">General</h3>
          <div className="space-y-4">
            {["Organization Name", "Timezone", "Currency"].map((field) => (
              <div key={field}>
                <label className="block text-sm text-gray-600 mb-1">{field}</label>
                <input
                  disabled
                  placeholder="—"
                  className="w-full max-w-sm px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-400 bg-gray-50 cursor-not-allowed"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Integrations</h3>
          <p className="text-sm text-gray-400">No integrations configured yet.</p>
        </div>
      </div>
    </>
  );
}
