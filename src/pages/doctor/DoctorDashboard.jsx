import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { Activity, ChevronRight, AlertCircle, CheckCircle } from 'lucide-react';

const DoctorDashboard = () => {
    const { patients, temperatures } = useData();
    const navigate = useNavigate();

    // Helper to get latest temp
    const getLatestTemp = (patientId) => {
        const patientTemps = temperatures
            .filter(t => t.patientId === patientId)
            .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        return patientTemps.length > 0 ? patientTemps[0] : null;
    };

    const getStatusParams = (temp) => {
        if (!temp) return { color: 'text-slate-400', text: 'No Data' };
        if (temp.temperature >= 38.0) return { color: 'text-red-500', text: 'Fever' };
        return { color: 'text-emerald-500', text: 'Normal' };
    };

    return (
        <div className="space-y-8">
            <h1 className="text-2xl font-bold text-slate-800">Doctor Dashboard</h1>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50 border-b border-slate-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-slate-500 text-sm">Patient</th>
                                <th className="px-6 py-4 font-semibold text-slate-500 text-sm">Age</th>
                                <th className="px-6 py-4 font-semibold text-slate-500 text-sm">Diagnosis</th>
                                <th className="px-6 py-4 font-semibold text-slate-500 text-sm">Latest Vital</th>
                                <th className="px-6 py-4 font-semibold text-slate-500 text-sm">Status</th>
                                <th className="px-6 py-4 font-semibold text-slate-500 text-sm">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {patients.filter(p => p.status === 'active').map(patient => {
                                const latestTemp = getLatestTemp(patient.id);
                                const status = getStatusParams(latestTemp);

                                return (
                                    <tr key={patient.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="font-semibold text-slate-900">{patient.name}</p>
                                                <p className="text-xs text-slate-400">Bed: {patient.bedNumber}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{patient.age}</td>
                                        <td className="px-6 py-4 text-slate-600">{patient.diagnosis}</td>
                                        <td className="px-6 py-4">
                                            {latestTemp ? (
                                                <div className="flex items-center gap-2">
                                                    <Activity className="h-4 w-4 text-slate-400" />
                                                    <span className="font-medium">{latestTemp.temperature}°C</span>
                                                    <span className="text-xs text-slate-400">
                                                        {new Date(latestTemp.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-slate-400 text-sm">No readings</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`flex items-center gap-1.5 font-medium ${status.color}`}>
                                                {status.text === 'Fever' ? (
                                                    <AlertCircle className="h-4 w-4" />
                                                ) : (
                                                    <CheckCircle className="h-4 w-4" />
                                                )}
                                                {status.text}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => navigate(`/doctor/patient/${patient.id}`)}
                                                className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
                                            >
                                                View Details
                                                <ChevronRight className="h-4 w-4" />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
