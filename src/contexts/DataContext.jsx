import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PATIENTS, INITIAL_TEMPERATURES, INITIAL_DOCTOR_VISITS } from '../data/mock';

const DataContext = createContext();

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};

export const DataProvider = ({ children }) => {
    // Load from local storage or fall back to mock data
    const [patients, setPatients] = useState(() => {
        const saved = localStorage.getItem('patients');
        return saved ? JSON.parse(saved) : INITIAL_PATIENTS;
    });

    const [temperatures, setTemperatures] = useState(() => {
        const saved = localStorage.getItem('temperatures');
        return saved ? JSON.parse(saved) : INITIAL_TEMPERATURES;
    });

    const [doctorVisits, setDoctorVisits] = useState(() => {
        const saved = localStorage.getItem('doctorVisits');
        return saved ? JSON.parse(saved) : INITIAL_DOCTOR_VISITS;
    });

    // Persist to local storage
    useEffect(() => {
        localStorage.setItem('patients', JSON.stringify(patients));
    }, [patients]);

    useEffect(() => {
        localStorage.setItem('temperatures', JSON.stringify(temperatures));
    }, [temperatures]);

    useEffect(() => {
        localStorage.setItem('doctorVisits', JSON.stringify(doctorVisits));
    }, [doctorVisits]);

    // Actions
    const addPatient = (patient) => {
        const newPatient = {
            ...patient,
            id: `p${Date.now()}`,
            status: 'active',
            admissionDate: new Date().toISOString().split('T')[0],
        };
        setPatients(prev => [...prev, newPatient]);
    };

    const dischargePatient = (id) => {
        setPatients(prev => prev.map(p =>
            p.id === id ? { ...p, status: 'discharged' } : p
        ));
        // Provide a bed... (logic handled by just checking active count)
    };

    const addTemperature = (patientId, temp) => {
        const newRecord = {
            patientId,
            temperature: parseFloat(temp),
            timestamp: new Date().toISOString(),
        };
        setTemperatures(prev => [...prev, newRecord]);
    };

    const addDoctorVisit = (patientId, notes) => {
        const newVisit = {
            patientId,
            notes,
            date: new Date().toISOString().split('T')[0],
        };
        setDoctorVisits(prev => [...prev, newVisit]);
    };

    const getPatientTemperatureHistory = (patientId) => {
        return temperatures
            .filter(t => t.patientId === patientId)
            .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    };

    const getStats = () => {
        const totalBeds = 74;
        const activePatients = patients.filter(p => p.status === 'active').length;
        const discharged = patients.filter(p => p.status === 'discharged').length;
        const deceased = patients.filter(p => p.status === 'deceased').length;

        return {
            occupancy: activePatients,
            totalBeds,
            occupancyRate: Math.round((activePatients / totalBeds) * 100),
            discharged,
            deceased,
            recoveryRate: discharged + deceased > 0 ? Math.round((discharged / (discharged + deceased)) * 100) : 0,
        };
    };

    return (
        <DataContext.Provider value={{
            patients,
            temperatures,
            doctorVisits,
            addPatient,
            dischargePatient,
            addTemperature,
            addDoctorVisit,
            getPatientTemperatureHistory,
            getStats
        }}>
            {children}
        </DataContext.Provider>
    );
};
