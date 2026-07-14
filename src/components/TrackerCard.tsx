import { useState, useEffect } from 'react';
import { TrackerData } from '../types';

interface TrackerCardProps {
  title: string;
  itemValue: number;
  totalItems: number;
  storageKey: string;
}

export default function TrackerCard({ title, itemValue, totalItems, storageKey }: TrackerCardProps) {
  const [data, setData] = useState<TrackerData>(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : Array(totalItems).fill(false);
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(data));
  }, [data, storageKey]);

  const toggleBox = (index: number) => {
    const newData = [...data];
    newData[index] = !newData[index];
    setData(newData);
  };

  const reset = () => {
    if (confirm('আপনি কি নিশ্চিত যে এই ট্র্যাকারটি রিসেট করতে চান?')) {
      setData(Array(totalItems).fill(false));
    }
  };

  const checkedCount = data.filter(val => val).length;
  const totalMoney = checkedCount * itemValue;
  const goalMoney = totalItems * itemValue;

  return (
    <div id={`tracker-${storageKey}`} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex-1 min-w-[320px]">
      <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-bold text-slate-800">{title}</h2>
        <span className="text-xs font-medium text-slate-400 uppercase tracking-widest">({totalItems} বার)</span>
      </div>
      <div className="bg-slate-100 text-slate-700 font-bold p-3 rounded-xl mb-4 text-sm">
        মোট জমা: ${totalMoney} / ${goalMoney} ({checkedCount}টি সম্পন্ন)
      </div>
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 mb-4">
        {data.map((checked, index) => (
          <div
            key={index}
            className={`aspect-square flex items-center justify-center border rounded-[3px] cursor-pointer transition-all ${
              checked
                ? 'bg-green-500 text-white border-green-600 font-bold'
                : 'bg-slate-50 border-slate-200 text-slate-300 hover:bg-slate-100'
            }`}
            onClick={() => toggleBox(index)}
          >
            {checked ? '✓' : index + 1}
          </div>
        ))}
      </div>
      <button
        onClick={reset}
        className="w-full bg-slate-50 text-slate-400 py-2 rounded-xl hover:bg-red-50 hover:text-red-500 transition text-sm font-bold uppercase tracking-widest"
      >
        রিসেট করুন
      </button>
    </div>
  );
}
