import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import LoginPage from './pages/LoginPage';
import ProtectedLayout from './components/layout/ProtectedLayout';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdmissionForm from './pages/admin/AdmissionForm';

import NurseDashboard from './pages/nurse/NurseDashboard';

import DoctorDashboard from './pages/doctor/DoctorDashboard';
import PatientDetails from './pages/doctor/PatientDetails';


function App() {
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            {/* Admin Routes */}
            <Route element={<ProtectedLayout allowedRoles={['admin']} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/admission" element={<AdmissionForm />} />
            </Route>

            {/* Nurse Routes */}
            <Route element={<ProtectedLayout allowedRoles={['nurse']} />}>
              <Route path="/nurse" element={<NurseDashboard />} />
            </Route>

            {/* Doctor Routes */}
            <Route element={<ProtectedLayout allowedRoles={['doctor']} />}>
              <Route path="/doctor" element={<DoctorDashboard />} />
              <Route path="/doctor/patient/:id" element={<PatientDetails />} />
            </Route>

            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </DataProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
