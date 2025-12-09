import React, { useState } from 'react';
import { X, Thermometer, Clock } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const TemperatureModal = ({ patientId, patientName, onClose }) => {
    const { addTemperature } = useData();
    const [temperature, setTemperature] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (temperature) {
            addTemperature(patientId, temperature);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden">
                <div className="bg-blue-600 px-6 py-4 flex items-center justify-between">
                    <h3 className="text-white font-semibold flex items-center gap-2">
                        <Thermometer className="h-5 w-5" />
                        Record Vitals
                    </h3>
                    <button onClick={onClose} className="text-blue-100 hover:text-white transition">
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="mb-6">
                        <p className="text-sm text-slate-500 mb-1">Patient Name</p>
                        <p className="text-lg font-medium text-slate-900">{patientName}</p>
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium text-slate-700 mb-2">Temperature (°C)</label>
                        <div className="relative">
                            <input
                                type="number"
                                step="0.1"
                                value={temperature}
                                onChange={(e) => setTemperature(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-4 pr-4 py-3 text-lg font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                                placeholder="37.0"
                                autoFocus
                                required
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">°C</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Recorded at {new Date().toLocaleTimeString()}
                        </p>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors shadow-sm"
                    >
                        Save Reading
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TemperatureModal;
