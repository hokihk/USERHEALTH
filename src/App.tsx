/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { useStore } from '@/src/store.ts';
import ErrorBoundary from '@/src/components/ErrorBoundary.tsx';
import { useSocket } from '@/src/hooks/useSocket.ts';
import { useAuth } from '@/src/hooks/useAuth.ts';
import LandingPage from '@/src/views/LandingPage.tsx';
import LoginPage from '@/src/views/auth/LoginPage.tsx';
import RegisterPage from '@/src/views/auth/RegisterPage.tsx';
import RoleSelectionPage from '@/src/views/auth/RoleSelectionPage.tsx';
import AdminDashboard from '@/src/views/AdminDashboard.tsx';
import EmployeeDashboard from '@/src/views/EmployeeDashboard.tsx';
import DoctorDashboard from '@/src/views/DoctorDashboard.tsx';
import LabDashboard from '@/src/views/LabDashboard.tsx';
import LawyerDashboard from '@/src/views/LawyerDashboard.tsx';
import PatientsPage from '@/src/views/doctor/PatientsPage.tsx';
import MedicalExaminationsPage from '@/src/views/doctor/MedicalExaminationsPage.tsx';
import DoctorAppointmentsPage from '@/src/views/doctor/AppointmentsPage.tsx';
import LabRequestsPage from '@/src/views/doctor/LabRequestsPage.tsx';
import LabResultsPage from '@/src/views/doctor/LabResultsPage.tsx';
import MedicalDecisionsPage from '@/src/views/doctor/MedicalDecisionsPage.tsx';
import HealthCertificatesPage from '@/src/views/doctor/HealthCertificatesPage.tsx';
import DoctorReportsPage from '@/src/views/doctor/ReportsPage.tsx';
import DoctorNotificationsPage from '@/src/views/doctor/NotificationsPage.tsx';
import DoctorDocumentsPage from '@/src/views/doctor/DocumentsPage.tsx';
import ActivityLogPage from '@/src/views/doctor/ActivityLogPage.tsx';
import DoctorProfilePage from '@/src/views/doctor/ProfilePage.tsx';
import DoctorSettingsPage from '@/src/views/doctor/SettingsPage.tsx';
import { Role } from '@/src/types.ts';
import ProfilePage from '@/src/components/pages/ProfilePage.tsx';
import SettingsPage from '@/src/components/pages/SettingsPage.tsx';
import NotificationsPage from '@/src/components/pages/NotificationsPage.tsx';
import ReportsPage from '@/src/components/pages/ReportsPage.tsx';
import AppointmentsPage from '@/src/components/pages/AppointmentsPage.tsx';
import DocumentsPage from '@/src/components/pages/DocumentsPage.tsx';
import ActivityPage from '@/src/components/pages/ActivityPage.tsx';
import AccessRestrictedPage from '@/src/components/pages/AccessRestrictedPage.tsx';
import NotFoundPage from '@/src/components/pages/NotFoundPage.tsx';
import AdminWorkforcePage from '@/src/views/admin/WorkforcePage.tsx';
import AdminDoctorsPage from '@/src/views/admin/DoctorsPage.tsx';
import AdminLaboratoriesPage from '@/src/views/admin/LaboratoriesPage.tsx';
import AdminCompliancePage from '@/src/views/admin/CompliancePage.tsx';
import AdminCertificatesPage from '@/src/views/admin/CertificatesPage.tsx';
import AdminAiRiskPage from '@/src/views/admin/AiRiskPage.tsx';
import { LabRoleRequestsPage, LabRoleResultsPage, LawyerConsultationsPage, LawyerFilesPage } from '@/src/views/MissingPages.tsx';

function ProtectedRoute({ children, allowedRoles }: { children: React.ReactElement; allowedRoles: Role[] }) {
  const { isAuthenticated, role } = useStore();
  if (!isAuthenticated) return <Navigate to="/auth/login" />;
  if (role && !allowedRoles.includes(role)) return <AccessRestrictedPage />;
  return children;
}

function AppInner() {
  useSocket();
  useAuth();
  const { theme, lang } = useStore();
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [theme, lang]);
  return null;
}

export default function App() {
  const { theme, setTheme, lang, setLang } = useStore();

  return (
    <BrowserRouter>
      <AppInner />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<LandingPage lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} />} />
          <Route path="/auth/login" element={<LoginPage />} />
          <Route path="/auth/register" element={<RegisterPage />} />
          <Route path="/auth/role-selection" element={<RoleSelectionPage />} />
          <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/workforce" element={<ProtectedRoute allowedRoles={['admin']}><AdminWorkforcePage /></ProtectedRoute>} />
          <Route path="/admin/doctors" element={<ProtectedRoute allowedRoles={['admin']}><AdminDoctorsPage /></ProtectedRoute>} />
          <Route path="/admin/laboratories" element={<ProtectedRoute allowedRoles={['admin']}><AdminLaboratoriesPage /></ProtectedRoute>} />
          <Route path="/admin/compliance" element={<ProtectedRoute allowedRoles={['admin']}><AdminCompliancePage /></ProtectedRoute>} />
          <Route path="/admin/certificates" element={<ProtectedRoute allowedRoles={['admin']}><AdminCertificatesPage /></ProtectedRoute>} />
          <Route path="/admin/ai-risk" element={<ProtectedRoute allowedRoles={['admin']}><AdminAiRiskPage /></ProtectedRoute>} />
          <Route path="/employee/dashboard" element={<ProtectedRoute allowedRoles={['employee']}><EmployeeDashboard /></ProtectedRoute>} />
          <Route path="/doctor/dashboard" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>} />
          <Route path="/doctor/patients" element={<ProtectedRoute allowedRoles={['doctor']}><PatientsPage /></ProtectedRoute>} />
          <Route path="/doctor/medical-examinations" element={<ProtectedRoute allowedRoles={['doctor']}><MedicalExaminationsPage /></ProtectedRoute>} />
          <Route path="/doctor/appointments" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorAppointmentsPage /></ProtectedRoute>} />
          <Route path="/doctor/lab-requests" element={<ProtectedRoute allowedRoles={['doctor']}><LabRequestsPage /></ProtectedRoute>} />
          <Route path="/doctor/lab-results" element={<ProtectedRoute allowedRoles={['doctor']}><LabResultsPage /></ProtectedRoute>} />
          <Route path="/doctor/medical-decisions" element={<ProtectedRoute allowedRoles={['doctor']}><MedicalDecisionsPage /></ProtectedRoute>} />
          <Route path="/doctor/health-certificates" element={<ProtectedRoute allowedRoles={['doctor']}><HealthCertificatesPage /></ProtectedRoute>} />
          <Route path="/doctor/reports" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorReportsPage /></ProtectedRoute>} />
          <Route path="/doctor/notifications" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorNotificationsPage /></ProtectedRoute>} />
          <Route path="/doctor/documents" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorDocumentsPage /></ProtectedRoute>} />
          <Route path="/doctor/activity-log" element={<ProtectedRoute allowedRoles={['doctor']}><ActivityLogPage /></ProtectedRoute>} />
          <Route path="/doctor/profile" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorProfilePage /></ProtectedRoute>} />
          <Route path="/doctor/settings" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorSettingsPage /></ProtectedRoute>} />
          <Route path="/lab/dashboard" element={<ProtectedRoute allowedRoles={['lab']}><LabDashboard /></ProtectedRoute>} />
          <Route path="/lab/requests" element={<ProtectedRoute allowedRoles={['lab']}><LabRoleRequestsPage /></ProtectedRoute>} />
          <Route path="/lab/results" element={<ProtectedRoute allowedRoles={['lab']}><LabRoleResultsPage /></ProtectedRoute>} />
          <Route path="/lawyer/dashboard" element={<ProtectedRoute allowedRoles={['lawyer']}><LawyerDashboard /></ProtectedRoute>} />
          <Route path="/lawyer/consultations" element={<ProtectedRoute allowedRoles={['lawyer']}><LawyerConsultationsPage /></ProtectedRoute>} />
          <Route path="/lawyer/files" element={<ProtectedRoute allowedRoles={['lawyer']}><LawyerFilesPage /></ProtectedRoute>} />

          <Route path="/:role/profile" element={<ProtectedRoute allowedRoles={['admin', 'employee', 'doctor', 'lab', 'lawyer']}><RolePageHandler page="profile" /></ProtectedRoute>} />
          <Route path="/:role/settings" element={<ProtectedRoute allowedRoles={['admin', 'employee', 'doctor', 'lab', 'lawyer']}><RolePageHandler page="settings" /></ProtectedRoute>} />
          <Route path="/:role/notifications" element={<ProtectedRoute allowedRoles={['admin', 'employee', 'doctor', 'lab', 'lawyer']}><RolePageHandler page="notifications" /></ProtectedRoute>} />
          <Route path="/:role/reports" element={<ProtectedRoute allowedRoles={['admin', 'employee', 'doctor', 'lab', 'lawyer']}><RolePageHandler page="reports" /></ProtectedRoute>} />
          <Route path="/:role/appointments" element={<ProtectedRoute allowedRoles={['admin', 'employee', 'doctor', 'lab', 'lawyer']}><RolePageHandler page="appointments" /></ProtectedRoute>} />
          <Route path="/:role/documents" element={<ProtectedRoute allowedRoles={['admin', 'employee', 'doctor', 'lab', 'lawyer']}><RolePageHandler page="documents" /></ProtectedRoute>} />
          <Route path="/:role/activity" element={<ProtectedRoute allowedRoles={['admin', 'employee', 'doctor', 'lab', 'lawyer']}><RolePageHandler page="activity" /></ProtectedRoute>} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}


function RolePageHandler({ page }: { page: string }) {
  const { role } = useParams<{ role: Role }>();
  if (!role) return <div>Invalid role</div>;
  
  switch (page) {
    case 'profile': return <ProfilePage role={role} />;
    case 'settings': return <SettingsPage role={role} />;
    case 'notifications': return <NotificationsPage role={role} />;
    case 'reports': return <ReportsPage role={role} />;
    case 'appointments': return <AppointmentsPage role={role} />;
    case 'documents': return <DocumentsPage role={role} />;
    case 'activity': return <ActivityPage role={role} />;
    default: return <div>Page not found</div>;
  }
}
