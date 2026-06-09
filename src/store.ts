import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Role } from '@/src/types.ts';
import { employeeService } from '@/src/services/employee.service.ts';
import { examService } from '@/src/services/exam.service.ts';
import { labService } from '@/src/services/lab.service.ts';
import { appointmentService } from '@/src/services/appointment.service.ts';
import { certificateService } from '@/src/services/certificate.service.ts';
import { notificationService } from '@/src/services/notification.service.ts';
import { doctorService } from '@/src/services/doctor.service.ts';

// ─── Entity Types ────────────────────────────────────────────────────────────

export interface Employee {
  id: string;
  name: string;
  role: string;
  status: 'Fit' | 'Unfit' | 'Pending Medical Check' | 'Waiting for Doctor Review';
  nextCheck: string;
  company?: string;
  riskLevel?: 'Low' | 'Medium' | 'High';
  lastExamDate?: string;
  nextAppointment?: string;
  department?: string;
  site?: string;
  team?: string;
  medicalHistory?: string[];
  age?: number;
  email?: string;
}

export interface MedicalExam {
  id: string;
  employeeId: string;
  status: 'Pending' | 'In Progress' | 'Lab Required' | 'Reviewing' | 'Completed';
  decision?: 'Fit to work' | 'Unfit to work' | 'Follow-up required' | 'Additional tests required' | 'Follow-up needed';
}

export interface LabRequest {
  id: string;
  examId: string;
  patientId: string;
  patientName: string;
  testType: string;
  laboratoryName: string;
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
  status: 'Pending' | 'Sent to Laboratory' | 'In Progress' | 'Result Uploaded' | 'Reviewed';
  createdDate: string;
  result?: string;
  referenceRange?: string;
  analyzedDate?: string;
}

export interface Appointment {
  id: string;
  employeeId: string;
  doctor: string;
  date: string;
}

export interface LegalCase {
  id: string;
  employeeId: string;
  status: 'Open' | 'Closed';
  messages: { sender: string; text: string; timestamp: string }[];
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  email: string;
  workload: number;
  status: 'Available' | 'Busy' | 'On Leave';
  rating: number;
}

export interface MedicalCertificate {
  id: string;
  employeeId: string;
  employeeName: string;
  type: string;
  issuedBy: string;
  issuedDate: string;
  expiryDate: string;
  status: 'Active' | 'Revoked' | 'Expired';
  signatureHash: string;
}

export interface VerifiedDocument {
  id: string;
  name: string;
  type: string;
  uploadedBy: string;
  uploadedAt: string;
  status: 'Pending' | 'Approved' | 'Declined';
  size: string;
  notes?: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  details: string;
  category: 'SYSTEM' | 'SECURITY' | 'COMPLIANCE' | 'MEDICAL' | 'LAB';
}

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info';
}

// ─── DB → Store Mappers ───────────────────────────────────────────────────────

function mapEmpStatus(s: string): Employee['status'] {
  const m: Record<string, Employee['status']> = {
    FIT: 'Fit', UNFIT: 'Unfit', WAITING_REVIEW: 'Waiting for Doctor Review',
  };
  return m[s] ?? 'Pending Medical Check';
}

function mapRisk(r?: string): Employee['riskLevel'] {
  const m: Record<string, Employee['riskLevel']> = { LOW: 'Low', MEDIUM: 'Medium', HIGH: 'High' };
  return r ? (m[r] ?? 'Low') : 'Low';
}

function mapEmp(e: any): Employee {
  return {
    id: e.id, name: e.name, role: e.jobTitle ?? '',
    status: mapEmpStatus(e.status), riskLevel: mapRisk(e.riskLevel),
    company: e.company, department: e.department, site: e.site, team: e.team,
    age: e.age, email: e.email,
    lastExamDate: e.lastExamDate ? new Date(e.lastExamDate).toISOString().split('T')[0] : '-',
    nextCheck: e.nextCheck ? new Date(e.nextCheck).toISOString().split('T')[0] : '-',
    medicalHistory: [], nextAppointment: undefined,
  };
}

function mapExamStatus(s: string): MedicalExam['status'] {
  const m: Record<string, MedicalExam['status']> = {
    PENDING: 'Pending', IN_PROGRESS: 'In Progress', LAB_REQUIRED: 'Lab Required',
    REVIEWING: 'Reviewing', COMPLETED: 'Completed',
  };
  return m[s] ?? 'Pending';
}

function mapDecision(d?: string | null): MedicalExam['decision'] | undefined {
  if (!d) return undefined;
  const m: Record<string, MedicalExam['decision']> = {
    FIT_TO_WORK: 'Fit to work', UNFIT_FOR_WORK: 'Unfit to work',
    RESTRICTED_DUTIES: 'Follow-up required', FURTHER_TESTS_REQUIRED: 'Additional tests required',
  };
  return m[d];
}

function mapExam(e: any): MedicalExam {
  return {
    id: e.id, employeeId: e.employeeId,
    status: mapExamStatus(e.status), decision: mapDecision(e.decision),
  };
}

function mapLabPriority(p: string): LabRequest['priority'] {
  const m: Record<string, LabRequest['priority']> = {
    NORMAL: 'Low', URGENT: 'High', EMERGENCY: 'Emergency',
  };
  return m[p] ?? 'Medium';
}

function mapLabStatus(s: string): LabRequest['status'] {
  const m: Record<string, LabRequest['status']> = {
    PENDING: 'Pending', SENT: 'Sent to Laboratory', IN_PROGRESS: 'In Progress',
    RESULT_UPLOADED: 'Result Uploaded', REVIEWED: 'Reviewed',
  };
  return m[s] ?? 'Pending';
}

function mapLabReq(l: any): LabRequest {
  return {
    id: l.id, examId: l.examId, patientId: l.employeeId,
    patientName: l.employee?.name ?? 'Unknown',
    testType: l.testType, laboratoryName: l.laboratoryName ?? '',
    priority: mapLabPriority(l.priority), status: mapLabStatus(l.status),
    createdDate: new Date(l.createdAt).toISOString().split('T')[0],
    result: l.interpretation ?? undefined, referenceRange: l.referenceRange ?? undefined,
    analyzedDate: l.completedAt ? new Date(l.completedAt).toISOString().split('T')[0] : undefined,
  };
}

function mapAppt(a: any): Appointment {
  return {
    id: a.id, employeeId: a.employeeId,
    doctor: a.doctor?.name ?? a.doctorId ?? '',
    date: new Date(a.date).toISOString(),
  };
}

function mapCert(c: any): MedicalCertificate {
  const st: Record<string, MedicalCertificate['status']> = {
    ACTIVE: 'Active', REVOKED: 'Revoked', EXPIRED: 'Expired',
  };
  return {
    id: c.id, employeeId: c.employeeId, employeeName: c.employee?.name ?? '',
    type: c.type ?? 'Occupational Fitness Certification',
    issuedBy: c.issuedBy ?? 'Attending Physician',
    issuedDate: new Date(c.issuedAt ?? c.createdAt).toISOString().split('T')[0],
    expiryDate: c.expiryDate ? new Date(c.expiryDate).toISOString().split('T')[0] : '-',
    status: st[c.status] ?? 'Active',
    signatureHash: c.signatureHash ?? `SHA256://cert-${c.id}`,
  };
}

function mapDoctor(d: any): Doctor {
  return {
    id: d.id, name: d.name, specialty: d.specialty, email: d.email,
    workload: 0, status: 'Available', rating: 4.5,
  };
}

function mapNotif(n: any): Notification {
  return { id: n.id, title: n.title, message: n.message, timestamp: n.createdAt, read: n.read };
}

// ─── Store to API Mappers ─────────────────────────────────────────────────────

function toApiRisk(r?: string): string {
  const m: Record<string, string> = { Low: 'LOW', Medium: 'MEDIUM', High: 'HIGH' };
  return m[r ?? 'Low'] ?? 'LOW';
}

function toApiDecision(d: MedicalExam['decision']): string {
  const m: Record<string, string> = {
    'Fit to work': 'FIT_TO_WORK', 'Unfit to work': 'UNFIT_FOR_WORK',
    'Follow-up required': 'RESTRICTED_DUTIES', 'Follow-up needed': 'RESTRICTED_DUTIES',
    'Additional tests required': 'FURTHER_TESTS_REQUIRED',
  };
  return m[d ?? ''] ?? 'FURTHER_TESTS_REQUIRED';
}

function toApiPriority(p: string): string {
  const m: Record<string, string> = {
    Low: 'NORMAL', Medium: 'NORMAL', High: 'URGENT', Emergency: 'EMERGENCY',
  };
  return m[p] ?? 'NORMAL';
}

// ─── Store Interface ──────────────────────────────────────────────────────────

interface AppStore {
  isAuthenticated: boolean;
  role: Role | null;
  currentUser: { id: string; name: string; email: string; role: string } | null;
  loading: boolean;

  employees: Employee[];
  medicalExams: MedicalExam[];
  labRequests: LabRequest[];
  appointments: Appointment[];
  legalCases: LegalCase[];
  notifications: Notification[];
  toasts: Toast[];
  doctors: Doctor[];
  certificates: MedicalCertificate[];
  documents: VerifiedDocument[];
  auditLogs: AuditLog[];

  theme: 'dark' | 'light';
  lang: 'en' | 'ar';

  // Auth
  login: (role: Role) => void;
  loginUser: (user: { id: string; name: string; email: string; role: string }) => void;
  logout: () => void;
  loadData: () => Promise<void>;

  // Access helpers
  getAccessibleEmployees: () => Employee[];
  getAccessibleExams: () => MedicalExam[];

  // Employee CRUD
  addEmployee: (nameOrEmployee: string | Partial<Employee>, optRole?: string) => void;
  updateEmployee: (id: string, employee: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;

  // Medical workflow
  requestExam: (employeeId: string) => void;
  createLabRequest: (examId: string, testType?: string, laboratoryName?: string, priority?: 'Low' | 'Medium' | 'High' | 'Emergency') => void;
  uploadLabResult: (labRequestId: string, result: string) => void;
  submitDecision: (examId: string, decision: MedicalExam['decision']) => void;
  bookAppointment: (employeeId: string, doctor: string, date: string) => void;

  // Legal
  startLegalCase: (employeeId: string) => void;
  addLegalMessage: (caseId: string, sender: string, text: string) => void;

  // Doctor CRUD
  addDoctor: (doctor: Partial<Doctor>) => void;
  updateDoctor: (id: string, doctor: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;

  // Certificates & Documents
  addCertificate: (cert: Partial<MedicalCertificate>) => void;
  revokeCertificate: (id: string) => void;
  uploadDocument: (doc: Partial<VerifiedDocument>) => void;
  verifyDocument: (id: string, status: 'Approved' | 'Declined', notes?: string) => void;

  // Utility
  addAuditLog: (action: string, details: string, category: AuditLog['category']) => void;
  addNotification: (title: string, message: string) => void;
  markAllRead: () => void;
  addToast: (message: string, type: 'success' | 'info') => void;
  removeToast: (id: string) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  setLang: (lang: 'en' | 'ar') => void;
}

// ─── Store ────────────────────────────────────────────────────────────────────

export const useStore = create<AppStore>()(persist((set, get) => ({
  isAuthenticated: !!localStorage.getItem('auth'),
  role: JSON.parse(localStorage.getItem('auth') || '{}').role || null,
  currentUser: null,
  loading: false,
  theme: (localStorage.getItem('uh-theme') as 'dark' | 'light') ?? 'dark',
  lang: (localStorage.getItem('uh-lang') as 'en' | 'ar') ?? 'en',

  employees: [], medicalExams: [], labRequests: [], appointments: [],
  legalCases: [], toasts: [], notifications: [], doctors: [],
  certificates: [], documents: [], auditLogs: [],

  // ── Access helpers ──────────────────────────────────────────────────────────

  getAccessibleEmployees: () => get().employees,

  getAccessibleExams: () => {
    const { role, medicalExams } = get();
    if (role === 'doctor') return medicalExams;
    if (role === 'lab') return medicalExams.filter(e => e.status === 'Lab Required');
    return [];
  },

  // ── Auth ───────────────────────────────────────────────────────────────────

  login: (role) => {
    localStorage.setItem('auth', JSON.stringify({ isAuthenticated: true, role }));
    set({ isAuthenticated: true, role });
  },

  loginUser: (user) => {
    localStorage.setItem('auth', JSON.stringify({ isAuthenticated: true, role: user.role }));
    set({ isAuthenticated: true, role: user.role as any, currentUser: user });
    get().loadData().catch(console.error);
  },

  logout: () => {
    localStorage.removeItem('auth');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    set({
      isAuthenticated: false, role: null, currentUser: null,
      employees: [], medicalExams: [], labRequests: [], appointments: [],
      legalCases: [], certificates: [], documents: [], auditLogs: [],
      notifications: [], doctors: [],
    });
  },

  // ── Load all data from API ─────────────────────────────────────────────────

  loadData: async () => {
    set({ loading: true });
    try {
      const [emps, exams, labs, appts, certs, notifs, docs] = await Promise.all([
        employeeService.list(),
        examService.list(),
        labService.list(),
        appointmentService.list(),
        certificateService.list(),
        notificationService.list(),
        doctorService.list(),
      ]);
      set({
        employees:    (emps   as any[]).map(mapEmp),
        medicalExams: (exams  as any[]).map(mapExam),
        labRequests:  (labs   as any[]).map(mapLabReq),
        appointments: (appts  as any[]).map(mapAppt),
        certificates: (certs  as any[]).map(mapCert),
        notifications:(notifs as any[]).map(mapNotif),
        doctors:      (docs   as any[]).map(mapDoctor),
        loading: false,
      });
    } catch {
      set({ loading: false });
    }
  },

  // ── Employee CRUD ──────────────────────────────────────────────────────────

  addEmployee: (nameOrEmployee, optRole) => {
    const tempId = `emp${Date.now()}`;
    const freshEmployee: Employee = typeof nameOrEmployee === 'string' ? {
      id: tempId, name: nameOrEmployee, role: optRole || 'Unspecified Role',
      status: 'Pending Medical Check',
      nextCheck: new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0],
      company: '', riskLevel: 'Low', lastExamDate: '-',
      department: 'Operations', site: 'Main Complex', team: 'Standard Wing',
      age: 30, email: '', medicalHistory: [],
    } : {
      id: tempId, name: nameOrEmployee.name || 'Unnamed Employee',
      role: nameOrEmployee.role || 'Unspecified Role',
      status: nameOrEmployee.status || 'Pending Medical Check',
      nextCheck: nameOrEmployee.nextCheck || new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0],
      company: nameOrEmployee.company || '', riskLevel: nameOrEmployee.riskLevel || 'Low',
      lastExamDate: nameOrEmployee.lastExamDate || '-',
      department: nameOrEmployee.department || 'Operations',
      site: nameOrEmployee.site || 'Main Complex',
      team: nameOrEmployee.team || 'Standard Wing',
      age: nameOrEmployee.age || 30,
      email: nameOrEmployee.email || '',
      medicalHistory: nameOrEmployee.medicalHistory || [],
    };

    set(state => ({
      employees: [...state.employees, freshEmployee],
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Personnel Node Initialized', user: 'Administrator', timestamp: new Date().toISOString(), details: `Registered ${freshEmployee.name} under ${freshEmployee.company}.`, category: 'SYSTEM' }, ...state.auditLogs],
      notifications: [{ id: `notif-${Date.now()}`, title: 'New Employee Added', message: `Added ${freshEmployee.name} to workforce.`, timestamp: new Date().toISOString(), read: false }, ...state.notifications],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: `Created record for ${freshEmployee.name}`, type: 'success' }],
    }));

    employeeService.create({
      name: freshEmployee.name, jobTitle: freshEmployee.role,
      email: freshEmployee.email || 'new@userhealth.co',
      company: freshEmployee.company || 'Unknown',
      department: freshEmployee.department, site: freshEmployee.site,
      team: freshEmployee.team, age: freshEmployee.age,
      riskLevel: toApiRisk(freshEmployee.riskLevel),
    }).then(saved => {
      set(s => ({ employees: s.employees.map(e => e.id === tempId ? { ...mapEmp(saved), medicalHistory: [], nextAppointment: undefined } : e) }));
    }).catch(console.error);
  },

  updateEmployee: (id, updatedFields) => {
    set(state => ({
      employees: state.employees.map(emp => emp.id === id ? { ...emp, ...updatedFields } : emp),
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Personnel Record Updated', user: 'Administrator', timestamp: new Date().toISOString(), details: `Modified record for ${state.employees.find(e => e.id === id)?.name || id}.`, category: 'SYSTEM' }, ...state.auditLogs],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: 'Employee profile updated.', type: 'success' }],
    }));

    const apiFields: any = {};
    if (updatedFields.role)       apiFields.jobTitle   = updatedFields.role;
    if (updatedFields.name)       apiFields.name       = updatedFields.name;
    if (updatedFields.email)      apiFields.email      = updatedFields.email;
    if (updatedFields.company)    apiFields.company    = updatedFields.company;
    if (updatedFields.department) apiFields.department = updatedFields.department;
    if (updatedFields.site)       apiFields.site       = updatedFields.site;
    if (updatedFields.team)       apiFields.team       = updatedFields.team;
    if (updatedFields.age)        apiFields.age        = updatedFields.age;
    if (updatedFields.riskLevel)  apiFields.riskLevel  = toApiRisk(updatedFields.riskLevel);

    if (Object.keys(apiFields).length > 0) {
      employeeService.update(id, apiFields).catch(console.error);
    }
  },

  deleteEmployee: (id) => {
    const targeted = get().employees.find(e => e.id === id);
    set(state => ({
      employees: state.employees.filter(emp => emp.id !== id),
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Personnel Node Removed', user: 'Administrator', timestamp: new Date().toISOString(), details: `Removed ${targeted?.name || id} from registers.`, category: 'SECURITY' }, ...state.auditLogs],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: 'Employee record removed.', type: 'info' }],
    }));

    employeeService.delete(id).catch(console.error);
  },

  // ── Medical Workflow ───────────────────────────────────────────────────────

  requestExam: (employeeId) => {
    const emp = get().employees.find(e => e.id === employeeId);
    const tempId = `e${Date.now()}`;

    set(state => ({
      medicalExams: [...state.medicalExams, { id: tempId, employeeId, status: 'Pending' }],
      employees: state.employees.map(e => e.id === employeeId ? { ...e, status: 'Waiting for Doctor Review' } : e),
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Exam Requested', user: 'Admin', timestamp: new Date().toISOString(), details: `Exam initiated for ${emp?.name || employeeId}.`, category: 'COMPLIANCE' }, ...state.auditLogs],
      notifications: [{ id: `notif-${Date.now()}`, title: 'Examination Requested', message: `Exam initiated for ${emp?.name || employeeId}.`, timestamp: new Date().toISOString(), read: false }, ...state.notifications],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: `Exam requested for ${emp?.name || 'Employee'}.`, type: 'success' }],
    }));

    examService.create({ employeeId }).then(saved => {
      set(s => ({ medicalExams: s.medicalExams.map(e => e.id === tempId ? mapExam(saved) : e) }));
    }).catch(console.error);
  },

  createLabRequest: (examId, testType = 'General Screening', laboratoryName = '', priority = 'Medium') => {
    const { employees, medicalExams } = get();
    const exam = medicalExams.find(e => e.id === examId);
    const employee = employees.find(emp => emp.id === exam?.employeeId);
    const tempId = `lr-${Math.floor(Math.random() * 900) + 100}`;

    set(state => ({
      labRequests: [{
        id: tempId, examId, patientId: employee?.id || 'unknown',
        patientName: employee?.name || 'Unknown Patient', testType, laboratoryName,
        priority, status: 'Pending', createdDate: new Date().toISOString().split('T')[0],
      }, ...state.labRequests],
      medicalExams: state.medicalExams.map(e => e.id === examId ? { ...e, status: 'Lab Required' } : e),
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Lab Request Issued', user: 'Clinical Provider', timestamp: new Date().toISOString(), details: `${priority} lab panel: "${testType}" for ${employee?.name || 'Patient'}.`, category: 'LAB' }, ...state.auditLogs],
      notifications: [{ id: `notif-${Date.now()}`, title: 'Lab Request Created', message: `${testType} requested for ${employee?.name || 'Patient'}.`, timestamp: new Date().toISOString(), read: false }, ...state.notifications],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: 'Lab request submitted.', type: 'info' }],
    }));

    if (employee) {
      labService.create({
        examId, employeeId: employee.id, testType,
        priority: toApiPriority(priority),
      }).then(saved => {
        set(s => ({ labRequests: s.labRequests.map(l => l.id === tempId ? { ...mapLabReq(saved), laboratoryName } : l) }));
      }).catch(console.error);
    }
  },

  uploadLabResult: (labRequestId, result) => {
    const req = get().labRequests.find(l => l.id === labRequestId);
    set(state => ({
      labRequests: state.labRequests.map(l => l.id === labRequestId ? { ...l, status: 'Result Uploaded', result, analyzedDate: new Date().toISOString().split('T')[0] } : l),
      medicalExams: state.medicalExams.map(e => e.id === req?.examId ? { ...e, status: 'Reviewing' } : e),
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Lab Result Uploaded', user: 'Laboratory Operator', timestamp: new Date().toISOString(), details: `Result uploaded for ${req?.patientName || 'Patient'}.`, category: 'LAB' }, ...state.auditLogs],
      notifications: [{ id: `notif-${Date.now()}`, title: 'Lab Result Uploaded', message: `Results ready for ${req?.patientName || 'Patient'}.`, timestamp: new Date().toISOString(), read: false }, ...state.notifications],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: `Results submitted for ${req?.patientName || 'Patient'}`, type: 'success' }],
    }));

    labService.submitResult(labRequestId, result).catch(console.error);
  },

  submitDecision: (examId, decision) => {
    const { medicalExams, employees } = get();
    const exam = medicalExams.find(e => e.id === examId);
    const employee = employees.find(emp => emp.id === exam?.employeeId);

    let empStatus: Employee['status'] = 'Fit';
    if (decision === 'Unfit to work') empStatus = 'Unfit';
    else if (decision === 'Follow-up required' || decision === 'Follow-up needed' || decision === 'Additional tests required') empStatus = 'Pending Medical Check';

    const newCert: MedicalCertificate | null = (decision === 'Fit to work' && employee) ? {
      id: `crt-${Date.now()}`,
      employeeId: employee.id, employeeName: employee.name,
      type: 'Occupational Fitness Certification', issuedBy: 'Attending Physician',
      issuedDate: new Date().toISOString().split('T')[0],
      expiryDate: new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0],
      status: 'Active', signatureHash: `SHA256://dec${Math.floor(Math.random()*1000)}bbfcbcd${Date.now().toString().slice(-4)}`,
    } : null;

    set(state => ({
      medicalExams: state.medicalExams.map(e => e.id === examId ? { ...e, status: 'Completed', decision } : e),
      employees: state.employees.map(emp => emp.id === employee?.id ? {
        ...emp, status: empStatus,
        lastExamDate: new Date().toISOString().split('T')[0],
        nextCheck: decision === 'Fit to work'
          ? new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0]
          : new Date(Date.now() + 30*24*60*60*1000).toISOString().split('T')[0],
      } : emp),
      labRequests: state.labRequests.map(lr => lr.examId === examId ? { ...lr, status: 'Reviewed' } : lr),
      certificates: newCert ? [newCert, ...state.certificates] : state.certificates,
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Clinical Decision Stamped', user: 'Doctor', timestamp: new Date().toISOString(), details: `Decision [${decision}] for ${employee?.name || 'unknown'}.`, category: 'MEDICAL' }, ...state.auditLogs],
      notifications: [{ id: `notif-${Date.now()}`, title: 'Medical Decision Rendered', message: `Decision for ${employee?.name || 'Employee'}: "${decision}".`, timestamp: new Date().toISOString(), read: false }, ...state.notifications],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: 'Assessment decision saved.', type: 'success' }],
    }));

    examService.decision(examId, { decision: toApiDecision(decision) }).then(() => {
      get().loadData().catch(console.error);
    }).catch(console.error);
  },

  bookAppointment: (employeeId, doctorName, date) => {
    const { employees, doctors } = get();
    const emp = employees.find(e => e.id === employeeId);
    const tempId = `ap-${Date.now()}`;

    set(state => ({
      appointments: [{ id: tempId, employeeId, doctor: doctorName, date }, ...state.appointments],
      employees: state.employees.map(e => e.id === employeeId ? { ...e, nextAppointment: date.split('T')[0] } : e),
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Appointment Scheduled', user: 'Scheduling', timestamp: new Date().toISOString(), details: `Appointment with ${doctorName} for ${emp?.name || employeeId}.`, category: 'MEDICAL' }, ...state.auditLogs],
      notifications: [{ id: `notif-${Date.now()}`, title: 'Appointment Scheduled', message: `Appointment with ${doctorName} for ${emp?.name || 'Employee'}.`, timestamp: new Date().toISOString(), read: false }, ...state.notifications],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: 'Appointment scheduled.', type: 'success' }],
    }));

    const doctor = doctors.find(d => d.name === doctorName);
    if (doctor) {
      appointmentService.create({ employeeId, doctorId: doctor.id, date }).then(saved => {
        set(s => ({ appointments: s.appointments.map(a => a.id === tempId ? mapAppt(saved) : a) }));
      }).catch(console.error);
    } else {
      doctorService.list().then((freshDocs: any[]) => {
        const d = freshDocs.find((x: any) => x.name === doctorName) ?? freshDocs[0];
        if (d) {
          appointmentService.create({ employeeId, doctorId: d.id, date }).then(saved => {
            set(s => ({ appointments: s.appointments.map(a => a.id === tempId ? mapAppt(saved) : a) }));
          }).catch(console.error);
        }
      }).catch(console.error);
    }
  },

  // ── Legal Cases ────────────────────────────────────────────────────────────

  startLegalCase: (employeeId) => {
    const emp = get().employees.find(e => e.id === employeeId);
    set(state => ({
      legalCases: [{ id: `lc${Date.now()}`, employeeId, status: 'Open', messages: [] }, ...state.legalCases],
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Legal Case Opened', user: 'Compliance', timestamp: new Date().toISOString(), details: `Case opened for ${emp?.name || employeeId}.`, category: 'COMPLIANCE' }, ...state.auditLogs],
      toasts: [...state.toasts, { id: `${Date.now()}`, message: 'Compliance case opened.', type: 'success' }],
    }));
  },

  addLegalMessage: (caseId, sender, text) => set(state => ({
    legalCases: state.legalCases.map(lc => lc.id === caseId
      ? { ...lc, messages: [...lc.messages, { sender, text, timestamp: new Date().toISOString() }] }
      : lc),
  })),

  // ── Doctor CRUD ────────────────────────────────────────────────────────────

  addDoctor: (doctorFields) => {
    const doc: Doctor = {
      id: `doc-${Date.now()}`, name: doctorFields.name || 'Dr. Guest',
      specialty: doctorFields.specialty || 'General Occupational Health',
      email: doctorFields.email || 'clinic@userhealth.co',
      workload: 0, status: 'Available', rating: doctorFields.rating || 4.5,
    };
    set(state => ({
      doctors: [...state.doctors, doc],
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Doctor Registered', user: 'Admin', timestamp: new Date().toISOString(), details: `Added ${doc.name}.`, category: 'SECURITY' }, ...state.auditLogs],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: `${doc.name} added.`, type: 'success' }],
    }));
  },

  updateDoctor: (id, doctorFields) => set(state => ({
    doctors: state.doctors.map(d => d.id === id ? { ...d, ...doctorFields } : d),
    toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: 'Doctor profile updated.', type: 'success' }],
  })),

  deleteDoctor: (id) => {
    const doc = get().doctors.find(d => d.id === id);
    set(state => ({
      doctors: state.doctors.filter(d => d.id !== id),
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: `${doc?.name || 'Doctor'} removed.`, type: 'info' }],
    }));
  },

  // ── Certificates & Documents ───────────────────────────────────────────────

  addCertificate: (certFields) => {
    const freshCert: MedicalCertificate = {
      id: `crt-${Date.now()}`, employeeId: certFields.employeeId || 'unknown',
      employeeName: certFields.employeeName || 'Employee',
      type: certFields.type || 'Annual General Checkup Clearance',
      issuedBy: certFields.issuedBy || 'Medical Officer',
      issuedDate: certFields.issuedDate || new Date().toISOString().split('T')[0],
      expiryDate: certFields.expiryDate || new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0],
      status: 'Active', signatureHash: `SHA256://cb7810${Date.now().toString().slice(-4)}`,
    };
    set(state => ({
      certificates: [freshCert, ...state.certificates],
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Certificate Issued', user: 'Administrator', timestamp: new Date().toISOString(), details: `Certificate issued for ${freshCert.employeeName}.`, category: 'COMPLIANCE' }, ...state.auditLogs],
      notifications: [{ id: `notif-${Date.now()}`, title: 'Certificate Issued', message: `Certificate issued for ${freshCert.employeeName}.`, timestamp: new Date().toISOString(), read: false }, ...state.notifications],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: 'Certificate issued.', type: 'success' }],
    }));
  },

  revokeCertificate: (id) => {
    const target = get().certificates.find(c => c.id === id);
    set(state => ({
      certificates: state.certificates.map(c => c.id === id ? { ...c, status: 'Revoked' } : c),
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Certificate Revoked', user: 'Admin', timestamp: new Date().toISOString(), details: `Revoked certificate for ${target?.employeeName || id}.`, category: 'COMPLIANCE' }, ...state.auditLogs],
      notifications: [{ id: `notif-${Date.now()}`, title: 'Certificate Revoked', message: `Certificate revoked for ${target?.employeeName || 'Worker'}.`, timestamp: new Date().toISOString(), read: false }, ...state.notifications],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: 'Certificate revoked.', type: 'info' }],
    }));

    certificateService.revoke(id).catch(console.error);
  },

  uploadDocument: (docFields) => {
    const freshDoc: VerifiedDocument = {
      id: `doc-${Date.now()}`, name: docFields.name || 'health_file.pdf',
      type: docFields.type || 'Clinical Document', uploadedBy: docFields.uploadedBy || 'Administrator',
      uploadedAt: new Date().toISOString(), status: 'Pending',
      size: docFields.size || '1.1 MB', notes: docFields.notes,
    };
    set(state => ({
      documents: [freshDoc, ...state.documents],
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Document Uploaded', user: 'Administrator', timestamp: new Date().toISOString(), details: `Uploaded ${freshDoc.name}.`, category: 'SECURITY' }, ...state.auditLogs],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: 'Document uploaded.', type: 'success' }],
    }));
  },

  verifyDocument: (id, status, notes) => {
    const target = get().documents.find(d => d.id === id);
    set(state => ({
      documents: state.documents.map(d => d.id === id ? { ...d, status, notes: notes || d.notes } : d),
      auditLogs: [{ id: `log-${Date.now()}`, action: 'Document Verified', user: 'Auditor', timestamp: new Date().toISOString(), details: `Document ${target?.name || id} set to ${status}.`, category: 'SECURITY' }, ...state.auditLogs],
      toasts: [...state.toasts, { id: `toast-${Date.now()}`, message: `Document ${status.toLowerCase()}.`, type: 'success' }],
    }));
  },

  // ── Utility ────────────────────────────────────────────────────────────────

  addAuditLog: (action, details, category) => set(state => ({
    auditLogs: [{ id: `log-${Date.now()}`, action, user: 'System', timestamp: new Date().toISOString(), details, category }, ...state.auditLogs],
  })),

  addNotification: (title, message) => set(state => ({
    notifications: [{ id: `notif-${Date.now()}`, title, message, timestamp: new Date().toISOString(), read: false }, ...state.notifications],
  })),

  markAllRead: () => set(state => ({ notifications: state.notifications.map(n => ({ ...n, read: true })) })),
  addToast: (message, type) => set(state => ({ toasts: [{ id: `toast-${Date.now()}`, message, type }, ...state.toasts] })),
  removeToast: (id) => set(state => ({ toasts: state.toasts.filter(t => t.id !== id) })),

  setTheme: (theme) => {
    localStorage.setItem('uh-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
    set({ theme });
  },
  setLang: (lang) => {
    localStorage.setItem('uh-lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    set({ lang });
  },

}), {
  name: 'uh-store',
  partialize: (s) => ({
    employees: s.employees, medicalExams: s.medicalExams, labRequests: s.labRequests,
    appointments: s.appointments, legalCases: s.legalCases, doctors: s.doctors,
    certificates: s.certificates, documents: s.documents, auditLogs: s.auditLogs,
    notifications: s.notifications, isAuthenticated: s.isAuthenticated,
    role: s.role, currentUser: s.currentUser, theme: s.theme, lang: s.lang,
  }),
}));
