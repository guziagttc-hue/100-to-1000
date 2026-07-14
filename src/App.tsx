/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import TrackerCard from './components/TrackerCard';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 tracking-tight text-center mb-10">ডলার ট্র্যাকিং বোর্ড</h1>
        <div className="flex flex-wrap gap-6 justify-center">
          <TrackerCard
            title="$১০ ট্র্যাকার"
            itemValue={10}
            totalItems={100}
            storageKey="dollar_tracker_10"
          />
          <TrackerCard
            title="$১০০০ ট্র্যাকার"
            itemValue={1000}
            totalItems={100}
            storageKey="dollar_tracker_1000"
          />
        </div>
      </div>
    </div>
  );
}
