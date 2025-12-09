import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Thermometer, CheckCircle, Clock } from 'lucide-react';
import TemperatureModal from '../../components/ui/TemperatureModal';

const NurseDashboard = () => {
    const { patients, temperatures } = useData();
    const [selectedPatient, setSelectedPatient] = useState(null);

    const getTodayStatus = (patientId) => {
        const today = new Date().toISOString().split('T')[0];
        const hasReading = temperatures.some(t =>
            t.patientId === patientId && t.timestamp.startsWith(today)
        );
        return hasReading ? 'completed' : 'pending';
    };

    const activePatients = patients.filter(p => p.status === 'active');
    const pendingCount = activePatients.filter(p => getTodayStatus(p.id) === 'pending').length;

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Nurse Dashboard</h1>
                    <p className="text-slate-500">
                        {activePatients.length} Active Patients • <span className="text-orange-500 font-medium">{pendingCount} Pending Readings</span>
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activePatients.map(patient => {
                    const status = getTodayStatus(patient.id);
                    return (
                        <div key={patient.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-semibold text-slate-900">{patient.name}</h3>
                                    <p className="text-sm text-slate-500">Bed: {patient.bedNumber}</p>
                                </div>
                                <div className={`px-2 py-1 rounded text-xs font-semibold uppercase tracking-wide
                    ${status === 'completed'
                                        ? 'bg-emerald-100 text-emerald-700'
                                        : 'bg-orange-100 text-orange-700'}`
                                }>
                                    {status}
                                </div>
                            </div>

                            <div className="mb-4">
                                <p className="text-xs text-slate-400 uppercase font-semibold">Diagnosis</p>
                                <p className="text-sm text-slate-700">{patient.diagnosis}</p>
                            </div>

                            <button
                                onClick={() => setSelectedPatient(patient)}
                                disabled={status === 'completed'}
                                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border transition-colors
                    ${status === 'completed'
                                        ? 'bg-emerald-50 border-emerald-100 text-emerald-600 cursor-default'
                                        : 'bg-blue-600 border-blue-600 text-white hover:bg-blue-700'}`
                                }
                            >
                                {status === 'completed' ? (
                                    <>
                                        <CheckCircle className="h-4 w-4" />
                                        Recorded Today
                                    </>
                                ) : (
                                    <>
                                        <Thermometer className="h-4 w-4" />
                                        Record Temp
                                    </>
                                )}
                            </button>
                        </div>
                    );
                })}
                {activePatients.length === 0 && (
                    <div className="col-span-3 text-center py-12 text-slate-400 bg-white rounded-xl border border-dashed border-slate-300">
                        No active patients.
                    </div>
                )}
            </div>

            {selectedPatient && (
                <TemperatureModal
                    patientId={selectedPatient.id}
                    patientName={selectedPatient.name}
                    onClose={() => setSelectedPatient(null)}
                />
            )}
        </div>
    );
};

export default NurseDashboard;
