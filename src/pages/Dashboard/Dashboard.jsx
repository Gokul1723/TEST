import StatCard from '../../components/Charts/StatCard';
import DonutChart from '../../components/Charts/DonutChart';
import ProgressBar from '../../components/Charts/ProgressBar';

export default function Dashboard() {
    return (
        <div className="p-6">
            {/* Top Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <StatCard title="All Apps" count={10} active />
                <StatCard title="All Customers" count={100} />
                <StatCard title="GroupSync App" count={20} />
                <StatCard title="Migration App" count={30} />
                <StatCard title="Zoom Webinar App" count={50} />
            </div>

            {/* Bar + Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Progress Status */}
                <div className="bg-white p-4 rounded-xl shadow-md">
                    <h2 className="text-[14px] font-semibold mb-4">All Unresolved Tickets by Status</h2>
                    <ProgressBar label="Open" value={78} />
                    <ProgressBar label="Work in progress" value={13} />
                    <ProgressBar label="New" value={4.5} />
                    <ProgressBar label="Closure in progress" value={2.3} />
                    <ProgressBar label="Pending" value={100} />
                </div>

                {/* Donut Charts */}
                <div className="bg-white p-4 rounded-xl shadow-md">
                    <h2 className="text-[14px] font-semibold mb-4">GroupSync Current Users</h2>
                    <DonutChart value={100} label="RCK Techiees" />
                </div>

                <div className="bg-white p-4 rounded-xl shadow-md">
                    <h2 className="text-[14px] font-semibold mb-4">Migration Current Users</h2>
                    <DonutChart value={95} label="RCK Techiees" />
                </div>
            </div>
        </div>
    );
}
