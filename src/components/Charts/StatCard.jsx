import { FaTicketAlt } from 'react-icons/fa';

export default function StatCard({ title, count, active }) {
  return (
    <div className={`rounded-xl px-4 py-5 shadow-md ${active ? 'bg-[#4397d3] text-white' : 'bg-[#f1faff] text-[#12344D]'}`}>
      <p className="text-[14px] font-semibold">{title}</p>
      <p className="text-[25px] font-bold mt-1">{count}</p>
    </div>
  );
}