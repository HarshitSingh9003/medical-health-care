
export const USERS = [
    { id: '1', name: 'Dr. Sarah Wilson', email: 'doctor@hospital.com', role: 'doctor' },
    { id: '2', name: 'Nurse John Doe', email: 'nurse@hospital.com', role: 'nurse' },
    { id: '3', name: 'Admin Staff', email: 'admin@hospital.com', role: 'admin' },
];

export const INITIAL_PATIENTS = [
    {
        id: 'p1',
        name: 'James Smith',
        age: 45,
        bedNumber: 'A-101',
        admissionDate: '2023-10-25',
        status: 'active', // active, discharged, deceased
        diagnosis: 'Viral Fever',
    },
    {
        id: 'p2',
        name: 'Maria Garcia',
        age: 62,
        bedNumber: 'B-205',
        admissionDate: '2023-10-26',
        status: 'active',
        diagnosis: 'Respiratory Infection',
    },
    {
        id: 'p3',
        name: 'Robert Johnson',
        age: 35,
        bedNumber: 'A-102',
        admissionDate: '2023-10-20',
        status: 'discharged',
        diagnosis: 'Viral Fever',
    },
];

export const INITIAL_TEMPERATURES = [
    { patientId: 'p1', temperature: 38.5, timestamp: '2023-10-27T08:00:00' },
    { patientId: 'p1', temperature: 38.2, timestamp: '2023-10-27T14:00:00' },
    { patientId: 'p1', temperature: 37.9, timestamp: '2023-10-28T08:00:00' },
    { patientId: 'p2', temperature: 39.1, timestamp: '2023-10-27T08:00:00' },
];

export const INITIAL_DOCTOR_VISITS = [
    { patientId: 'p1', date: '2023-10-27', notes: 'Patient showing slight improvement. Continue current medication.' },
];
