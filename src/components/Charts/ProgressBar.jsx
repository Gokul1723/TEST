export default function ProgressBar({ label, value }) {
  return (
    <div className="mb-2">
      <div className="flex justify-between mb-1">
        <span className="text-[13px] font-medium text-gray-700">{label}</span>
        <span className="text-[13px] font-medium text-gray-700">{value}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div className="bg-gradient-to-r from-[#df6ea6] to-[#a771da] h-2.5 rounded-full" style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
}
