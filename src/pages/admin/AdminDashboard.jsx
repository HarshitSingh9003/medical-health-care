import React from 'react';
import { useData } from '../../contexts/DataContext';
import {
    Users,
    BedDouble,
    Activity,
    UserCheck,
    AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ icon: Icon, label, value, subtext, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-start justify-between">
            <div>
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-2">{value}</h3>
            </div>
            <div className={`p-3 rounded-lg ${color}`}>
                <Icon className="h-6 w-6 text-white" />
            </div>
        </div>
        {subtext && <p className="text-sm text-slate-400 mt-2">{subtext}</p>}
    </div>
);

const AdminDashboard = () => {
    const { getStats, patients, dischargePatient } = useData();
    const stats = getStats();

    // Pending discharges could be simulated by checking if a patient is effectively "cured" but still active, 
    // OR we can add a 'readyForDischarge' flag in the future.
    // For now, let's just list all active patients.

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
                <p className="text-slate-500">Overview of facility status and bed occupancy</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon={BedDouble}
                    label="Bed Occupancy"
                    value={`${stats.occupancy} / ${stats.totalBeds}`}
                    subtext={`${stats.occupancyRate}% utilization`}
                    color="bg-blue-500"
                />
                <StatCard
                    icon={UserCheck}
                    label="Recovered"
                    value={stats.discharged}
                    subtext="Total discharged patients"
                    color="bg-emerald-500"
                />
                <StatCard
                    icon={AlertCircle}
                    label="Mortality"
                    value={stats.deceased}
                    subtext="Total deceased"
                    color="bg-red-500"
                />
                <StatCard
                    icon={Activity}
                    label="Recovery Rate"
                    value={`${stats.recoveryRate}%`}
                    subtext="Based on outcomes"
                    color="bg-indigo-500"
                />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="font-semibold text-lg text-slate-800">Active Patients</h2>
                    <Link to="/admin/admission" className="text-blue-600 text-sm font-medium hover:underline">
                        + New Admission
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 text-slate-500 font-medium">
                            <tr>
                                <th className="px-6 py-4">Patient Name</th>
                                <th className="px-6 py-4">Bed No</th>
                                <th className="px-6 py-4">Admission Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {patients.filter(p => p.status === 'active').map(patient => (
                                <tr key={patient.id} className="hover:bg-slate-50/50">
                                    <td className="px-6 py-4 font-medium text-slate-900">{patient.name}</td>
                                    <td className="px-6 py-4">{patient.bedNumber}</td>
                                    <td className="px-6 py-4">{patient.admissionDate}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                            Active
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => dischargePatient(patient.id)}
                                            className="text-red-600 hover:text-red-700 font-medium text-xs border border-red-200 px-3 py-1 rounded hover:bg-red-50 transition"
                                        >
                                            Discharge
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {patients.filter(p => p.status === 'active').length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-8 text-center text-slate-400">
                                        No active patients. Bed availability is 100%.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
