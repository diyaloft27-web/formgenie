export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold text-gray-900">✨ FormGenie</h1>
          <p className="text-gray-500 mt-2">Describe your client — AI builds the perfect lead form</p>
        </div>

        {/* Chat Area */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 min-h-[400px] mb-4 flex flex-col justify-end">
          <p className="text-gray-400 text-center text-sm">Start by describing your client below...</p>
        </div>

        {/* Input */}
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="e.g. Luxury hotel chain looking to capture high intent booking inquiries..."
            className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-400"
          />
          <button className="bg-blue-600 text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-blue-700">
            Generate
          </button>
        </div>

      </div>
    </div>
  );
}