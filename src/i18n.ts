import { useStore } from './store';

export type Lang = 'en' | 'ar';

const t = {
  en: {
    // ── Nav groups ──
    overview: 'Overview', clinical: 'Clinical', management: 'Management',
    account: 'Account', workforce: 'Workforce', compliance: 'Compliance',
    commandCenter: 'Command Center',

    // ── Nav items ──
    dashboard: 'Dashboard', aiAnalytics: 'AI Analytics',
    employees: 'Employees', doctors: 'Doctors', laboratories: 'Laboratories',
    certificates: 'Certificates', patients: 'Patients', examinations: 'Examinations',
    appointments: 'Appointments', labRequests: 'Lab Requests', labResults: 'Lab Results',
    decisions: 'Decisions', reports: 'Reports', documents: 'Documents',
    notifications: 'Notifications', activityLog: 'Activity Log',
    profile: 'Profile', settings: 'Settings', cases: 'Cases',
    consultations: 'Consultations', files: 'Files', requests: 'Requests',
    results: 'Results', complianceNav: 'Compliance',

    // ── Roles ──
    administrator: 'Administrator', clinicalDoctor: 'Clinical Doctor',
    labTechnician: 'Lab Technician', legalCounsel: 'Legal Counsel', employee: 'Employee',
    admin: 'Admin', doctor: 'Doctor', lab: 'Lab Tech', lawyer: 'Lawyer',

    // ── Auth ──
    welcomeBack: 'Welcome Back', signInContinue: 'Sign in to continue',
    email: 'Email address', password: 'Password', signIn: 'Sign In',
    signingIn: 'Signing in…', noAccount: "Don't have an account?",
    createAccount: 'Create Account', fullName: 'Full Name',
    confirmPassword: 'Confirm Password', alreadyAccount: 'Already have an account?',
    signInHere: 'Sign in here', selectRole: 'Select Your Role',
    selectRoleDesc: 'Choose the role that best describes your position',
    continueWithRole: 'Continue',
    invalidCredentials: 'Invalid email or password.',
    demoLogins: 'Quick Demo Login',
    systemOverview: 'System oversight',
    patientCare: 'Patient care',
    labAnalysis: 'Lab analysis',
    legalCounselDesc: 'Legal counsel',
    healthPortal: 'Health portal',

    // ── Actions ──
    save: 'Save Changes', cancel: 'Cancel', delete: 'Delete', edit: 'Edit',
    search: 'Search…', filter: 'Filter', exportPdf: 'Export PDF',
    exportJson: 'Export JSON', print: 'Print', download: 'Download PDF',
    upload: 'Upload Result', add: 'Add', submit: 'Submit',
    confirm: 'Confirm', close: 'Close', loading: 'Loading…',
    noData: 'No data found', logout: 'Sign Out', viewAll: 'View all →',
    scheduleAppointment: 'Schedule Appointment',
    markAllRead: 'Mark all read', send: 'Send',
    addEmployee: 'Add Employee', requestExam: 'Request Exam',
    generateCert: 'Generate Certificate', scheduleDoctor: 'Schedule Doctor',

    // ── Status ──
    fit: 'Fit', unfit: 'Unfit', pending: 'Pending', completed: 'Completed',
    inProgress: 'In Progress', active: 'Active', expired: 'Expired',
    revoked: 'Revoked', scheduled: 'Scheduled', cancelled: 'Cancelled',
    open: 'Open', closed: 'Closed', approved: 'Approved', declined: 'Declined',
    reviewed: 'Reviewed', resultUploaded: 'Result Uploaded', sent: 'Sent',

    // ── Risk ──
    low: 'Low', medium: 'Medium', high: 'High', emergency: 'Emergency',

    // ── Stats ──
    totalEmployees: 'Total Employees', complianceRate: 'Compliance Rate',
    labTestsDone: 'Lab Tests Done', certificatesIssued: 'Certificates',
    pendingExams: 'Pending Exams', upcomingAppointments: 'Upcoming',
    openCases: 'Open Cases', pendingRequests: 'Pending Requests',
    activeCases: 'Active Cases', totalPatients: 'Total Patients',

    // ── Admin Dashboard ──
    adminDashTitle: 'Admin Dashboard',
    adminDashSub: 'Platform-wide health analytics and workforce oversight',
    aiRiskCenter: 'AI Risk Center',
    complianceOverview: 'Compliance Overview',
    employeeStatus: 'Employee Status',
    riskDistribution: 'Risk Distribution by Company',
    criticalAlerts: 'Critical Alerts',
    recentActivity: 'Recent Activity',
    complianceTrend: 'Compliance Trend',
    allEmployees: 'All Employees',
    fitEmployees: 'Fit',
    unfitEmployees: 'Unfit',
    totalCerts: 'Certificates',
    riskLevel: 'Risk Level',
    company: 'Company',
    lastExam: 'Last Exam',
    nextCheck: 'Next Check',
    status: 'Status',
    noAlerts: 'No critical alerts',
    name: 'Name',
    role: 'Role',

    // ── Doctor Dashboard ──
    doctorDashTitle: 'Doctor Dashboard',
    doctorDashSub: 'Manage patients, lab reviews, and medical clearances',
    activePatients: 'Active Patients',
    pendingLab: 'Pending Lab',
    awaitingDecision: 'Awaiting Decision',
    todaysReviews: "Today's Reviews",
    patientOverview: 'Patient Overview',
    labRequestsOverview: 'Lab Requests',
    pendingDecisions: 'Pending Decisions',
    examinationVolume: 'Examination Volume',
    latestExam: 'Latest Exam',
    noExam: 'No exam',
    viewPatients: 'Patients',

    // ── Employee Dashboard ──
    empDashTitle: 'My Health Dashboard',
    empDashSub: 'Your personal occupational health portal',
    myHealthStatus: 'Health Status',
    myNextCheck: 'Next Check',
    myLastExam: 'Last Exam',
    myRiskLevel: 'Risk Level',
    myAppointments: 'My Appointments',
    myDocuments: 'My Documents',
    healthTimeline: 'Health Timeline',
    noAppointmentsScheduled: 'No upcoming appointments',
    bookAppointment: 'Book Appointment',
    viewDocuments: 'View Documents',

    // ── Lab Dashboard ──
    labDashTitle: 'Lab Dashboard',
    labDashSub: 'Manage test requests and upload results',
    pendingTests: 'Pending Tests',
    completedToday: 'Completed Today',
    urgentTests: 'Urgent',
    inProgressTests: 'In Progress',
    pendingRequestsTab: 'Pending Requests',
    completedResults: 'Completed Results',
    testType: 'Test Type',
    priority: 'Priority',
    laboratory: 'Laboratory',
    requestedDate: 'Requested',
    noRequests: 'No pending requests',

    // ── Lawyer Dashboard ──
    lawyerDashTitle: 'Legal Dashboard',
    lawyerDashSub: 'Manage legal cases and employee consultations',
    activeCasesCount: 'Active Cases',
    pendingConsult: 'Pending Consultations',
    resolvedCases: 'Resolved Cases',
    totalCases: 'Total Cases',
    recentCases: 'Recent Cases',
    caseId: 'Case ID',
    caseStatus: 'Status',

    // ── Settings ──
    appearance: 'Appearance', theme: 'Theme', dark: 'Dark', light: 'Light',
    language: 'Language', interfaceLanguage: 'Interface Language',
    notificationsTitle: 'Notifications', emailNotifications: 'Email Notifications',
    browserAlerts: 'Browser Alerts', labResultAlerts: 'Lab Result Alerts',
    appointmentReminders: 'Appointment Reminders',
    security: 'Security', changePassword: 'Change Password',
    twoFactor: 'Two-Factor Authentication', activeSessions: 'Active Sessions',
    dangerZone: 'Danger Zone', deleteAccount: 'Delete Account',
    deleteAccountDesc: 'Permanently remove your account and all data',
    changePasswordSub: 'Update your account password',
    twoFactorSub: 'Add an extra layer of security',
    activeSessionsSub: 'Manage logged-in devices',

    // ── Profile ──
    myProfile: 'My Profile', accountInfo: 'Account Info', healthStatus: 'Health Status',
    accessLevel: 'Access Level', lastChanged: 'Last changed: never',

    // ── Reports ──
    reportsAnalytics: 'Reports & Analytics',
    workforceOverview: 'Workforce health & compliance overview',
    complianceTrend2: 'Compliance Trend', healthStatusDist: 'Health Status',
    riskDistribution2: 'Risk Level Distribution', period: 'Period',
    week: 'Week', month: 'Month', quarter: 'Quarter',

    // ── Appointments ──
    allAppointments: 'All Appointments',
    noAppointments: 'No appointments scheduled',
    patient: 'Patient', doctorLabel: 'Doctor', dateTime: 'Date & Time',
    upcoming: 'upcoming', total: 'total',

    // ── Lab ──
    resultInterpretation: 'Result / Interpretation',
    enterResult: 'Enter test result values and interpretation…',
    submitResult: 'Submit Result', noResults: 'No results uploaded yet',
    done: 'Done',

    // ── Notifications ──
    notificationsEmpty: 'No notifications', notifTotal: 'total',

    // ── Header ──
    searchHint: 'Quick search…',

    // ── Landing page ──
    landingBadge: 'Occupational Health Intelligence Platform',
    landingHero1: 'The Smarter Way to',
    landingHero2: 'Manage Workforce Health',
    landingHeroSub: 'A unified platform connecting doctors, laboratories, legal counsel, and employees — with real-time data, AI-driven risk analysis, and tamper-proof certificates.',
    landingCta1: 'Start Free Trial',
    landingCta2: 'View Demo',
    landingTrust1: 'No credit card required',
    landingTrust2: 'HIPAA compliant',
    landingTrust3: 'Setup in 5 min',
    landingStatsEmp: 'Employees Managed',
    landingStatsComp: 'Compliance Rate',
    landingStatsPartners: 'Partner Companies',
    landingStatsResponse: 'Max Response Time',
    landingFeaturesLabel: 'Platform Capabilities',
    landingFeaturesTitle1: 'Everything Your Workforce',
    landingFeaturesTitle2: 'Health Program Needs',
    landingFeaturesSub: 'Six integrated modules covering the full occupational health lifecycle — from first examination to legal compliance.',
    landingWorkflowLabel: '5-Step Process',
    landingWorkflowTitle: 'How It Works',
    landingWorkflowSub: 'From company registration to certified compliance — the entire workflow in one platform.',
    landingRolesLabel: 'Role-Based Dashboards',
    landingRolesTitle: 'Built for Every Stakeholder',
    landingSecurityLabel: 'Enterprise Security',
    landingSecurityTitle1: 'Zero-Compromise',
    landingSecurityTitle2: 'Data Protection',
    landingSecuritySub: 'Built on military-grade encryption and strict role-based access control. Medical data stays isolated — companies see only what compliance requires.',
    landingTestimonialsLabel: 'Social Proof',
    landingTestimonialsTitle: 'Trusted by Industry Leaders',
    landingTestimonialsSub: 'Hear from the doctors, HR leaders, and lawyers who rely on User Health every day.',
    landingFaqLabel: 'FAQ',
    landingFaqTitle: 'Frequently Asked Questions',
    landingCtaLabel: 'Get Started Today',
    landingCtaTitle1: 'Ready to Transform Your',
    landingCtaTitle2: 'Occupational Health Program?',
    landingCtaSub: 'Join 540+ companies that have modernised their workforce health management. No long contracts — set up in under 5 minutes.',
    landingCtaDemo: 'Schedule a Demo',
    landingNavFeatures: 'Features',
    landingNavWorkflow: 'Workflow',
    landingNavSecurity: 'Security',
    landingNavFaq: 'FAQ',
    landingLogin: 'Login',
    landingGetStarted: 'Get Started',
    landingFooterDesc: 'The next generation of intelligent occupational health management — secure, compliant, and real-time.',
    landingFooterPlatform: 'Platform',
    landingFooterCompany: 'Company',
    landingFooterLegal: 'Legal',
    landingFooterLang: 'Language',
    landingExplore: 'Explore',

    // ── Features data ──
    feat1Title: 'Medical Examinations',
    feat1Desc: 'Full digital workflow from scheduling to final decision — paperless, real-time, and traceable.',
    feat2Title: 'Laboratory Integration',
    feat2Desc: 'Seamless lab request routing, result uploads, and biomarker flagging with instant doctor alerts.',
    feat3Title: 'Health Certificates',
    feat3Desc: 'Digitally signed, tamper-proof fitness certificates generated automatically on exam completion.',
    feat4Title: 'AI Risk Analytics',
    feat4Desc: 'Machine learning models identify occupational risk clusters before they become liabilities.',
    feat5Title: 'Legal Protection',
    feat5Desc: 'End-to-end encrypted legal consultations and complaint management for full employee protection.',
    feat6Title: 'Real-time Alerts',
    feat6Desc: 'Instant notifications for lab results, medical decisions, and appointment changes via WebSocket.',

    // ── Workflow steps ──
    step1Title: 'Company Onboarding',
    step1Desc: 'Register your company, set up departments, sites, and team structures in minutes.',
    step2Title: 'Employee Enrollment',
    step2Desc: 'Import employee records with health history, risk profiles, and required exam schedules.',
    step3Title: 'Medical Examinations',
    step3Desc: 'Doctors conduct, record, and issue preliminary decisions from a unified clinical workspace.',
    step4Title: 'Lab Workflow',
    step4Desc: 'Automated lab requests, result uploads, and biomarker analysis with real-time alerts.',
    step5Title: 'Compliance & Certs',
    step5Desc: 'Generate certified fitness documents and track organisational compliance in one dashboard.',

    // ── Role descriptions ──
    roleAdminDesc: 'Full platform oversight, AI analytics, workforce compliance.',
    roleDoctorDesc: 'Clinical exams, lab orders, medical decisions, certificates.',
    roleLabDesc: 'Receive requests, upload results, manage biomarker alerts.',
    roleLawyerDesc: 'Encrypted consultations, document management, case tracking.',
    roleEmpDesc: 'Personal health portal, appointment booking, document download.',

    // ── Security items ──
    sec1: 'AES-256 encryption at rest + TLS 1.3 in transit',
    sec2: 'Role-based access — zero cross-role data leakage',
    sec3: 'Immutable audit log for every platform action',
    sec4: 'GDPR-compliant with data residency controls',

    // ── Testimonials ──
    test1: '"User Health cut our compliance audit time from 3 weeks to 2 days. The automated certificate generation alone saved us thousands."',
    test1Name: 'Sarah Johnson', test1Role: 'Chief HR Officer', test1Co: 'TechNova Global',
    test2: '"As an occupational physician, having lab results, decisions, and certificates in one place is transformative."',
    test2Name: 'Dr. Marcus Reid', test2Role: 'Occupational Physician', test2Co: 'CityHealth Network',
    test3: '"The encrypted legal consultation module gives our workers a genuinely safe channel."',
    test3Name: 'Elena Kowalski', test3Role: 'Senior Legal Counsel', test3Co: 'LawGroup Partners',

    // ── FAQs ──
    faq1Q: 'How is patient data protected?',
    faq1A: 'All data is encrypted at rest (AES-256) and in transit (TLS 1.3). Role-based access control ensures each user sees only what their role permits, with a full immutable audit log for every action.',
    faq2Q: 'Which roles are supported?',
    faq2A: 'The platform supports five roles: Admin (system oversight), Doctor (clinical workflow), Lab Technician (results & analysis), Lawyer (legal consultations), and Employee (personal health portal).',
    faq3Q: 'Can we export data and reports?',
    faq3A: 'Yes. Every dashboard includes PDF export for certificates, compliance reports, and lab results. JSON export is available for data migration and integration with third-party systems.',
    faq4Q: 'Is the platform available in Arabic?',
    faq4A: 'Yes. The platform fully supports both English and Arabic with complete RTL layout, Cairo font rendering, and fully localised interface strings across all modules.',

    // ── CTA ──
    ctaFooterNote: 'No credit card required · HIPAA compliant · Setup in 5 minutes',

    // ── Employee Dashboard extra ──
    healthProfile: 'Health Profile',
    myDepartment: 'Department',
    weeklyActivityScore: 'Weekly Activity Score',
    healthWellnessTracking: 'Health & wellness tracking this week',
    noEmployeeRecord: 'No employee record found',

    // ── Register page ──
    joinOrgPlatform: "Join your organization's health platform",
    selectYourRole: 'Select your role',
    minCharsPass: 'Min. 8 characters',

    // ── Doctor Profile ──
    professionalBio: 'Professional Biography',
    clinicalAffiliations: 'Clinical Affiliations',
    certificationsSeals: 'Certifications & Seals',
    boardCertified: 'Board Certified OHS',
    digitalStampActive: 'Digital Stamp Active',
    digitalVerification: 'Digital Verification',
    licenseNumber: 'Licence Number',
    occupationalExpert: 'Occupational Pathology Expert',
    toxicologyExpert: 'Toxicology Expert',
    chiefMedicalOfficer: 'Chief Medical Officer',

    // ── Certificate page ──
    signingAuthority: 'Signing Authority',
    validUntil: 'Valid Clearance Until',
    electronicSignature: 'Electronic Signature',
    attendingPhysician: 'Attending Physician',
    fitnessDeclaration: 'Fitness Declaration',
    certSerial: 'Certificate Serial',
    ohsClinic: 'OHS Clinic',
    certVerified: 'Verified',

    // ── Forms common ──
    selectDoctor: 'Select Doctor',
    selectEmployee: 'Select Employee',
    enterLabName: 'Enter laboratory name',
    facilityPartner: 'Facility Partner',
    priorityLevel: 'Priority Level',
    sealingOfficer: 'Sealing Officer',
    validityDuration: 'Validity Duration',
    months: 'months',
    year: 'year',

    // ── Patients page ──
    assignedPhysician: 'Assigned Physician',
    labTestTypeLabel: 'Lab Test Type',
    confirmDelete: 'Are you sure you want to remove this employee?',
    requestLabTest: 'Request Lab Test',
    signDecision: 'Sign Medical Decision',
    scheduleAppt: 'Schedule Appointment',
    fitToWork: 'Fit to work',
    unfitToWork: 'Unfit to work',
    followUpRequired: 'Follow-up required',
    additionalTests: 'Additional tests required',

    // ── Lab / Exam forms ──
    labFacilityLabel: 'Accredited Laboratory Facility',
    testResultValues: 'Enter test result values and interpretation...',
    diagnosticSimulator: 'Diagnostic Simulator',

    // ── Lawyer pages ──
    newConsultation: 'New Consultation',
    caseList: 'Cases',
    noMessages: 'No messages yet. Start the consultation.',
    selectCase: 'Select a case to view consultation',
    typeMessage: 'Type a message...',
    openCasesCount: 'open cases',

    // ── Workforce admin ──
    bookingDate: 'Appointment Date',
    confirmAppointment: 'Confirm Appointment',
    employeeDetails: 'Employee Details',
    addNewEmployee: 'Add New Employee',
    jobTitle: 'Job Title',
    age: 'Age',
    site: 'Site',
    team: 'Team',
    emailLabel: 'Email',

    // ── Doctors admin ──
    specialty: 'Specialty',
    licenseNum: 'License Number',
    workload: 'Workload',
    rating: 'Rating',
    available: 'Available',
    busy: 'Busy',
    onLeave: 'On Leave',
    addDoctor: 'Add Doctor',

    // ── Compliance ──
    complianceDash: 'Compliance Dashboard',
    overallScore: 'Overall Score',
    criticalIssues: 'Critical Issues',
    pendingActions: 'Pending Actions',
    lastAudit: 'Last Audit',

    // ── Documents ──
    uploadDocument: 'Upload Document',
    documentType: 'Document Type',
    documentName: 'Document Name',
    fileSize: 'File Size',
    uploadedBy: 'Uploaded By',
    uploadDate: 'Upload Date',
    noDocuments: 'No documents found',

    // ── Activity ──
    auditTrail: 'Complete Audit Trail',
    encryptedLedger: 'Encrypted Ledger Audit Stream',
    noActivityMatch: 'No actions match search terms.',
    targetPatient: 'Target Patient',

    // ── Notifications ──
    noNotifications: 'No notifications yet',
    markRead: 'Mark as read',

    // ── Settings ──
    profileSettings: 'Profile Settings',
    currentPassword: 'Current Password',
    newPassword: 'New Password',
    confirmNewPassword: 'Confirm New Password',
    saveSettings: 'Save Settings',

    // ── Misc ──
    backToDashboard: 'Back to Dashboard',
    accessRestricted: 'Access Restricted',
    pageNotFound: 'Page Not Found',
    goHome: 'Go Home',
  },

  ar: {
    // ── Nav groups ──
    overview: 'نظرة عامة', clinical: 'سريري', management: 'إدارة',
    account: 'الحساب', workforce: 'فريق العمل', compliance: 'الامتثال',
    commandCenter: 'مركز القيادة',

    // ── Nav items ──
    dashboard: 'لوحة التحكم', aiAnalytics: 'تحليلات الذكاء الاصطناعي',
    employees: 'الموظفون', doctors: 'الأطباء', laboratories: 'المختبرات',
    certificates: 'الشهادات', patients: 'المرضى', examinations: 'الفحوصات',
    appointments: 'المواعيد', labRequests: 'طلبات المختبر', labResults: 'نتائج المختبر',
    decisions: 'القرارات الطبية', reports: 'التقارير', documents: 'المستندات',
    notifications: 'الإشعارات', activityLog: 'سجل النشاط',
    profile: 'الملف الشخصي', settings: 'الإعدادات', cases: 'القضايا',
    consultations: 'الاستشارات', files: 'الملفات', requests: 'الطلبات',
    results: 'النتائج', complianceNav: 'الامتثال',

    // ── Roles ──
    administrator: 'مدير النظام', clinicalDoctor: 'طبيب سريري',
    labTechnician: 'فني مختبر', legalCounsel: 'مستشار قانوني', employee: 'موظف',
    admin: 'مدير', doctor: 'طبيب', lab: 'فني مختبر', lawyer: 'محامي',

    // ── Auth ──
    welcomeBack: 'مرحباً بعودتك', signInContinue: 'سجّل دخولك للمتابعة',
    email: 'البريد الإلكتروني', password: 'كلمة المرور', signIn: 'تسجيل الدخول',
    signingIn: 'جارٍ التسجيل…', noAccount: 'ليس لديك حساب؟',
    createAccount: 'إنشاء حساب', fullName: 'الاسم الكامل',
    confirmPassword: 'تأكيد كلمة المرور', alreadyAccount: 'لديك حساب بالفعل؟',
    signInHere: 'سجّل دخولك هنا', selectRole: 'اختر دورك',
    selectRoleDesc: 'اختر الدور الذي يصف منصبك',
    continueWithRole: 'متابعة',
    invalidCredentials: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
    demoLogins: 'دخول تجريبي سريع',
    systemOverview: 'إشراف على النظام',
    patientCare: 'رعاية المرضى',
    labAnalysis: 'تحليل المختبر',
    legalCounselDesc: 'استشارة قانونية',
    healthPortal: 'بوابة الصحة',

    // ── Actions ──
    save: 'حفظ التغييرات', cancel: 'إلغاء', delete: 'حذف', edit: 'تعديل',
    search: 'بحث…', filter: 'تصفية', exportPdf: 'تصدير PDF',
    exportJson: 'تصدير JSON', print: 'طباعة', download: 'تحميل PDF',
    upload: 'رفع النتيجة', add: 'إضافة', submit: 'إرسال',
    confirm: 'تأكيد', close: 'إغلاق', loading: 'جارٍ التحميل…',
    noData: 'لا توجد بيانات', logout: 'تسجيل الخروج', viewAll: 'عرض الكل ←',
    scheduleAppointment: 'جدولة موعد',
    markAllRead: 'تحديد الكل كمقروء', send: 'إرسال',
    addEmployee: 'إضافة موظف', requestExam: 'طلب فحص',
    generateCert: 'إنشاء شهادة', scheduleDoctor: 'جدولة طبيب',

    // ── Status ──
    fit: 'لائق', unfit: 'غير لائق', pending: 'قيد الانتظار', completed: 'مكتمل',
    inProgress: 'قيد التنفيذ', active: 'نشط', expired: 'منتهي الصلاحية',
    revoked: 'ملغي', scheduled: 'مجدول', cancelled: 'ملغي',
    open: 'مفتوح', closed: 'مغلق', approved: 'معتمد', declined: 'مرفوض',
    reviewed: 'تمت المراجعة', resultUploaded: 'تم رفع النتيجة', sent: 'أُرسل',

    // ── Risk ──
    low: 'منخفض', medium: 'متوسط', high: 'مرتفع', emergency: 'طارئ',

    // ── Stats ──
    totalEmployees: 'إجمالي الموظفين', complianceRate: 'معدل الامتثال',
    labTestsDone: 'اختبارات مكتملة', certificatesIssued: 'الشهادات',
    pendingExams: 'فحوصات معلقة', upcomingAppointments: 'مواعيد قادمة',
    openCases: 'قضايا مفتوحة', pendingRequests: 'طلبات معلقة',
    activeCases: 'قضايا نشطة', totalPatients: 'إجمالي المرضى',

    // ── Admin Dashboard ──
    adminDashTitle: 'لوحة تحكم المدير',
    adminDashSub: 'تحليلات صحة المنصة والإشراف على موظفيك',
    aiRiskCenter: 'مركز المخاطر بالذكاء الاصطناعي',
    complianceOverview: 'نظرة عامة على الامتثال',
    employeeStatus: 'حالة الموظفين',
    riskDistribution: 'توزيع المخاطر حسب الشركة',
    criticalAlerts: 'التنبيهات الحرجة',
    recentActivity: 'النشاط الأخير',
    complianceTrend: 'اتجاه الامتثال',
    allEmployees: 'جميع الموظفين',
    fitEmployees: 'لائقون',
    unfitEmployees: 'غير لائقين',
    totalCerts: 'الشهادات',
    riskLevel: 'مستوى الخطر',
    company: 'الشركة',
    lastExam: 'آخر فحص',
    nextCheck: 'الفحص القادم',
    status: 'الحالة',
    noAlerts: 'لا توجد تنبيهات حرجة',
    name: 'الاسم',
    role: 'الدور',

    // ── Doctor Dashboard ──
    doctorDashTitle: 'لوحة تحكم الطبيب',
    doctorDashSub: 'إدارة المرضى ومراجعات المختبر والتصاريح الطبية',
    activePatients: 'المرضى النشطون',
    pendingLab: 'طلبات مختبر معلقة',
    awaitingDecision: 'في انتظار قرار',
    todaysReviews: 'مراجعات اليوم',
    patientOverview: 'نظرة عامة على المرضى',
    labRequestsOverview: 'طلبات المختبر',
    pendingDecisions: 'القرارات المعلقة',
    examinationVolume: 'حجم الفحوصات',
    latestExam: 'آخر فحص',
    noExam: 'لا يوجد فحص',
    viewPatients: 'المرضى',

    // ── Employee Dashboard ──
    empDashTitle: 'لوحة صحتي',
    empDashSub: 'بوابتك الشخصية للصحة المهنية',
    myHealthStatus: 'حالتي الصحية',
    myNextCheck: 'الفحص القادم',
    myLastExam: 'آخر فحص',
    myRiskLevel: 'مستوى الخطر',
    myAppointments: 'مواعيدي',
    myDocuments: 'مستنداتي',
    healthTimeline: 'الجدول الزمني الصحي',
    noAppointmentsScheduled: 'لا توجد مواعيد قادمة',
    bookAppointment: 'حجز موعد',
    viewDocuments: 'عرض المستندات',

    // ── Lab Dashboard ──
    labDashTitle: 'لوحة تحكم المختبر',
    labDashSub: 'إدارة طلبات الاختبارات ورفع النتائج',
    pendingTests: 'اختبارات معلقة',
    completedToday: 'مكتملة اليوم',
    urgentTests: 'عاجل',
    inProgressTests: 'قيد التنفيذ',
    pendingRequestsTab: 'الطلبات المعلقة',
    completedResults: 'النتائج المكتملة',
    testType: 'نوع الاختبار',
    priority: 'الأولوية',
    laboratory: 'المختبر',
    requestedDate: 'تاريخ الطلب',
    noRequests: 'لا توجد طلبات معلقة',

    // ── Lawyer Dashboard ──
    lawyerDashTitle: 'لوحة تحكم المستشار القانوني',
    lawyerDashSub: 'إدارة القضايا القانونية واستشارات الموظفين',
    activeCasesCount: 'القضايا النشطة',
    pendingConsult: 'استشارات معلقة',
    resolvedCases: 'قضايا منتهية',
    totalCases: 'إجمالي القضايا',
    recentCases: 'القضايا الأخيرة',
    caseId: 'رقم القضية',
    caseStatus: 'الحالة',

    // ── Settings ──
    appearance: 'المظهر', theme: 'السمة', dark: 'داكن', light: 'فاتح',
    language: 'اللغة', interfaceLanguage: 'لغة الواجهة',
    notificationsTitle: 'الإشعارات', emailNotifications: 'إشعارات البريد',
    browserAlerts: 'تنبيهات المتصفح', labResultAlerts: 'تنبيهات نتائج المختبر',
    appointmentReminders: 'تذكيرات المواعيد',
    security: 'الأمان', changePassword: 'تغيير كلمة المرور',
    twoFactor: 'المصادقة الثنائية', activeSessions: 'الجلسات النشطة',
    dangerZone: 'منطقة الخطر', deleteAccount: 'حذف الحساب',
    deleteAccountDesc: 'إزالة حسابك وجميع بياناتك بشكل نهائي',
    changePasswordSub: 'تحديث كلمة مرور حسابك',
    twoFactorSub: 'إضافة طبقة أمان إضافية',
    activeSessionsSub: 'إدارة الأجهزة المسجّل دخولها',

    // ── Profile ──
    myProfile: 'ملفي الشخصي', accountInfo: 'معلومات الحساب',
    healthStatus: 'الحالة الصحية', accessLevel: 'مستوى الوصول',
    lastChanged: 'آخر تغيير: لم يتم',

    // ── Reports ──
    reportsAnalytics: 'التقارير والتحليلات',
    workforceOverview: 'نظرة عامة على صحة موظفيك وامتثالهم',
    complianceTrend2: 'اتجاه الامتثال', healthStatusDist: 'توزيع الحالة الصحية',
    riskDistribution2: 'توزيع مستويات المخاطر', period: 'الفترة',
    week: 'أسبوع', month: 'شهر', quarter: 'ربع سنة',

    // ── Appointments ──
    allAppointments: 'جميع المواعيد',
    noAppointments: 'لا توجد مواعيد مجدولة',
    patient: 'المريض', doctorLabel: 'الطبيب', dateTime: 'التاريخ والوقت',
    upcoming: 'قادمة', total: 'إجمالي',

    // ── Lab ──
    resultInterpretation: 'النتيجة / التفسير',
    enterResult: 'أدخل قيم نتيجة الاختبار والتفسير…',
    submitResult: 'إرسال النتيجة', noResults: 'لم يتم رفع نتائج بعد',
    done: 'مكتمل',

    // ── Notifications ──
    notificationsEmpty: 'لا توجد إشعارات', notifTotal: 'إجمالي',

    // ── Header ──
    searchHint: 'بحث سريع…',

    // ── Landing page ──
    landingBadge: 'منصة ذكاء الصحة المهنية',
    landingHero1: 'الطريقة الأذكى',
    landingHero2: 'لإدارة صحة موظفيك وحمايتهم',
    landingHeroSub: 'منصة موحدة تربط الأطباء والمختبرات والمستشارين القانونيين والموظفين — مع بيانات فورية وتحليل مخاطر بالذكاء الاصطناعي وشهادات محمية.',
    landingCta1: 'ابدأ تجربة مجانية',
    landingCta2: 'عرض تجريبي',
    landingTrust1: 'لا بطاقة ائتمانية مطلوبة',
    landingTrust2: 'متوافق مع HIPAA',
    landingTrust3: 'إعداد في 5 دقائق',
    landingStatsEmp: 'موظف مُدار',
    landingStatsComp: 'معدل الامتثال',
    landingStatsPartners: 'شركة شريكة',
    landingStatsResponse: 'أقصى وقت استجابة',
    landingFeaturesLabel: 'قدرات المنصة',
    landingFeaturesTitle1: 'كل ما يحتاجه برنامج',
    landingFeaturesTitle2: 'لحماية صحة موظفيك',
    landingFeaturesSub: 'ستة وحدات متكاملة تغطي دورة حياة الصحة المهنية بالكامل — من الفحص الأول إلى الامتثال القانوني.',
    landingWorkflowLabel: '5 خطوات',
    landingWorkflowTitle: 'كيف تعمل المنصة',
    landingWorkflowSub: 'من تسجيل الشركة إلى الامتثال المعتمد — سير العمل بالكامل في منصة واحدة.',
    landingRolesLabel: 'لوحات تحكم حسب الدور',
    landingRolesTitle: 'مصممة لكل أصحاب المصلحة',
    landingSecurityLabel: 'أمان المؤسسات',
    landingSecurityTitle1: 'حماية بيانات',
    landingSecurityTitle2: 'بلا تنازلات',
    landingSecuritySub: 'مبنية على تشفير من الدرجة العسكرية وتحكم صارم في الوصول. تبقى البيانات الطبية معزولة — تراها الشركات فقط عند الحاجة.',
    landingTestimonialsLabel: 'آراء العملاء',
    landingTestimonialsTitle: 'موثوق به من قِبَل قادة الصناعة',
    landingTestimonialsSub: 'استمع من الأطباء ومديري الموارد البشرية والمحامين الذين يعتمدون على User Health يومياً.',
    landingFaqLabel: 'الأسئلة الشائعة',
    landingFaqTitle: 'الأسئلة الأكثر شيوعاً',
    landingCtaLabel: 'ابدأ اليوم',
    landingCtaTitle1: 'هل أنت مستعد لتحويل',
    landingCtaTitle2: 'برنامج الصحة المهنية؟',
    landingCtaSub: 'انضم إلى أكثر من 540 شركة حدّثت إدارة صحة موظفيها وحمايتهم. لا عقود طويلة — الإعداد في أقل من 5 دقائق.',
    landingCtaDemo: 'جدولة عرض توضيحي',
    landingNavFeatures: 'الميزات',
    landingNavWorkflow: 'سير العمل',
    landingNavSecurity: 'الأمان',
    landingNavFaq: 'الأسئلة الشائعة',
    landingLogin: 'تسجيل الدخول',
    landingGetStarted: 'ابدأ الآن',
    landingFooterDesc: 'الجيل القادم من إدارة الصحة المهنية الذكية — آمن ومتوافق وفوري.',
    landingFooterPlatform: 'المنصة',
    landingFooterCompany: 'الشركة',
    landingFooterLegal: 'القانوني',
    landingFooterLang: 'اللغة',
    landingExplore: 'استكشف',

    // ── Features data ──
    feat1Title: 'الفحوصات الطبية',
    feat1Desc: 'سير عمل رقمي كامل من الجدولة إلى القرار النهائي — بلا ورق، فوري، وقابل للتتبع.',
    feat2Title: 'تكامل المختبرات',
    feat2Desc: 'توجيه طلبات المختبر، رفع النتائج، وإشارات علامات الاختبار مع تنبيهات فورية للطبيب.',
    feat3Title: 'شهادات اللياقة المهنية',
    feat3Desc: 'شهادات لياقة موقّعة رقمياً ومقاومة للتزوير تُنشأ تلقائياً عند اكتمال الفحص.',
    feat4Title: 'تحليل المخاطر بالذكاء الاصطناعي',
    feat4Desc: 'نماذج تعلم آلي تحدد مجموعات مخاطر المهنة قبل أن تصبح التزامات.',
    feat5Title: 'الحماية القانونية',
    feat5Desc: 'استشارات قانونية مشفرة من طرف لطرف وإدارة شكاوى لحماية كاملة للموظف.',
    feat6Title: 'تنبيهات فورية',
    feat6Desc: 'إشعارات فورية لنتائج المختبر والقرارات الطبية وتغييرات المواعيد عبر WebSocket.',

    // ── Workflow steps ──
    step1Title: 'تسجيل الشركة',
    step1Desc: 'سجّل شركتك وأنشئ الأقسام والمواقع وهياكل الفريق في دقائق.',
    step2Title: 'تسجيل الموظفين',
    step2Desc: 'استورد سجلات الموظفين مع التاريخ الصحي وملفات المخاطر وجداول الفحص المطلوبة.',
    step3Title: 'الفحوصات الطبية',
    step3Desc: 'يُجري الأطباء الفحوصات ويسجلون نتائجها ويُصدرون قرارات أولية من مساحة عمل موحدة.',
    step4Title: 'سير عمل المختبر',
    step4Desc: 'طلبات مختبر آلية، رفع نتائج، وتحليل علامات حيوية مع تنبيهات فورية.',
    step5Title: 'الامتثال والشهادات',
    step5Desc: 'أنشئ وثائق لياقة معتمدة وتتبع الامتثال التنظيمي في لوحة تحكم واحدة.',

    // ── Role descriptions ──
    roleAdminDesc: 'إشراف كامل على المنصة، تحليلات الذكاء الاصطناعي، امتثال الموظفين.',
    roleDoctorDesc: 'فحوصات سريرية، طلبات مختبر، قرارات طبية، شهادات.',
    roleLabDesc: 'استلام الطلبات، رفع النتائج، إدارة تنبيهات العلامات الحيوية.',
    roleLawyerDesc: 'استشارات مشفرة، إدارة المستندات، تتبع القضايا.',
    roleEmpDesc: 'بوابة صحة شخصية، حجز مواعيد، تحميل مستندات.',

    // ── Security items ──
    sec1: 'تشفير AES-256 عند التخزين + TLS 1.3 عند النقل',
    sec2: 'تحكم في الوصول حسب الدور — صفر تسرب للبيانات بين الأدوار',
    sec3: 'سجل تدقيق غير قابل للتغيير لكل إجراء على المنصة',
    sec4: 'متوافق مع GDPR مع ضوابط إقامة البيانات',

    // ── Testimonials ──
    test1: '"قلّص User Health وقت تدقيق الامتثال من 3 أسابيع إلى يومين. توليد الشهادات التلقائي وحده وفّر الآلاف."',
    test1Name: 'سارة جونسون', test1Role: 'مديرة الموارد البشرية', test1Co: 'TechNova Global',
    test2: '"كطبيب مهني، وجود نتائج المختبر والقرارات والشهادات في مكان واحد أمر تحويلي."',
    test2Name: 'د. ماركوس ريد', test2Role: 'طبيب مهني', test2Co: 'CityHealth Network',
    test3: '"وحدة الاستشارات القانونية المشفرة تمنح عمالنا قناة آمنة حقيقية."',
    test3Name: 'إيلينا كوالسكي', test3Role: 'مستشار قانوني أول', test3Co: 'LawGroup Partners',

    // ── FAQs ──
    faq1Q: 'كيف تُحمى بيانات المريض؟',
    faq1A: 'جميع البيانات مشفرة عند التخزين (AES-256) وأثناء النقل (TLS 1.3). يضمن التحكم في الوصول القائم على الأدوار أن كل مستخدم يرى ما يسمح له دوره بالاطلاع عليه، مع سجل تدقيق غير قابل للتغيير لكل إجراء.',
    faq2Q: 'ما الأدوار المدعومة؟',
    faq2A: 'تدعم المنصة خمسة أدوار: مدير (إشراف على النظام)، طبيب (سير العمل السريري)، فني مختبر (النتائج والتحليل)، محامي (استشارات قانونية)، وموظف (بوابة صحية شخصية).',
    faq3Q: 'هل يمكننا تصدير البيانات والتقارير؟',
    faq3A: 'نعم. تتضمن كل لوحة تحكم تصدير PDF للشهادات وتقارير الامتثال ونتائج المختبر. التصدير بصيغة JSON متاح للنقل والتكامل مع الأنظمة الخارجية.',
    faq4Q: 'هل المنصة متاحة باللغة العربية؟',
    faq4A: 'نعم. تدعم المنصة بالكامل اللغتين الإنجليزية والعربية مع تخطيط RTL كامل، ومعالجة خط Cairo، وواجهة مترجمة بالكامل عبر جميع الوحدات.',

    // ── CTA ──
    ctaFooterNote: 'لا بطاقة ائتمانية مطلوبة · متوافق مع HIPAA · إعداد في 5 دقائق',

    // ── Employee Dashboard extra ──
    healthProfile: 'الملف الصحي',
    myDepartment: 'القسم',
    weeklyActivityScore: 'نشاط الأسبوع',
    healthWellnessTracking: 'تتبع الصحة والعافية هذا الأسبوع',
    noEmployeeRecord: 'لم يُعثر على سجل موظف',

    // ── Register page ──
    joinOrgPlatform: 'انضم إلى منصة صحة مؤسستك',
    selectYourRole: 'اختر دورك',
    minCharsPass: 'الحد الأدنى 8 أحرف',

    // ── Doctor Profile ──
    professionalBio: 'السيرة المهنية',
    clinicalAffiliations: 'الانتماءات السريرية',
    certificationsSeals: 'الشهادات والأختام',
    boardCertified: 'معتمد من مجلس OHS',
    digitalStampActive: 'الختم الرقمي نشط',
    digitalVerification: 'التحقق الرقمي',
    licenseNumber: 'رقم الترخيص',
    occupationalExpert: 'خبير أمراض مهنية',
    toxicologyExpert: 'خبير علم السموم',
    chiefMedicalOfficer: 'كبير المسؤولين الطبيين',

    // ── Certificate page ──
    signingAuthority: 'جهة الإصدار',
    validUntil: 'صالح حتى',
    electronicSignature: 'التوقيع الإلكتروني',
    attendingPhysician: 'الطبيب المعالج',
    fitnessDeclaration: 'إعلان اللياقة',
    certSerial: 'رقم الشهادة',
    ohsClinic: 'عيادة OHS',
    certVerified: 'معتمد',

    // ── Forms common ──
    selectDoctor: 'اختر طبيباً',
    selectEmployee: 'اختر موظفاً',
    enterLabName: 'أدخل اسم المختبر',
    facilityPartner: 'المنشأة الشريكة',
    priorityLevel: 'مستوى الأولوية',
    sealingOfficer: 'مسؤول الإصدار',
    validityDuration: 'مدة الصلاحية',
    months: 'أشهر',
    year: 'سنة',

    // ── Patients page ──
    assignedPhysician: 'الطبيب المعين',
    labTestTypeLabel: 'نوع اختبار المختبر',
    confirmDelete: 'هل أنت متأكد من إزالة هذا الموظف؟',
    requestLabTest: 'طلب اختبار مختبر',
    signDecision: 'توقيع القرار الطبي',
    scheduleAppt: 'جدولة موعد',
    fitToWork: 'لائق للعمل',
    unfitToWork: 'غير لائق للعمل',
    followUpRequired: 'متابعة مطلوبة',
    additionalTests: 'اختبارات إضافية مطلوبة',

    // ── Lab / Exam forms ──
    labFacilityLabel: 'منشأة المختبر المعتمدة',
    testResultValues: 'أدخل قيم النتيجة والتفسير...',
    diagnosticSimulator: 'محاكي التشخيص',

    // ── Lawyer pages ──
    newConsultation: 'استشارة جديدة',
    caseList: 'القضايا',
    noMessages: 'لا توجد رسائل بعد. ابدأ الاستشارة.',
    selectCase: 'اختر قضية لعرض الاستشارة',
    typeMessage: 'اكتب رسالة...',
    openCasesCount: 'قضايا مفتوحة',

    // ── Workforce admin ──
    bookingDate: 'تاريخ الموعد',
    confirmAppointment: 'تأكيد الموعد',
    employeeDetails: 'تفاصيل الموظف',
    addNewEmployee: 'إضافة موظف جديد',
    jobTitle: 'المسمى الوظيفي',
    age: 'العمر',
    site: 'الموقع',
    team: 'الفريق',
    emailLabel: 'البريد الإلكتروني',

    // ── Doctors admin ──
    specialty: 'التخصص',
    licenseNum: 'رقم الترخيص',
    workload: 'عبء العمل',
    rating: 'التقييم',
    available: 'متاح',
    busy: 'مشغول',
    onLeave: 'في إجازة',
    addDoctor: 'إضافة طبيب',

    // ── Compliance ──
    complianceDash: 'لوحة الامتثال',
    overallScore: 'الدرجة الإجمالية',
    criticalIssues: 'مشكلات حرجة',
    pendingActions: 'إجراءات معلقة',
    lastAudit: 'آخر تدقيق',

    // ── Documents ──
    uploadDocument: 'رفع مستند',
    documentType: 'نوع المستند',
    documentName: 'اسم المستند',
    fileSize: 'حجم الملف',
    uploadedBy: 'رُفع بواسطة',
    uploadDate: 'تاريخ الرفع',
    noDocuments: 'لا توجد مستندات',

    // ── Activity ──
    auditTrail: 'سجل التدقيق الكامل',
    encryptedLedger: 'دفتر أستاذ مشفر',
    noActivityMatch: 'لا توجد إجراءات تطابق البحث.',
    targetPatient: 'المريض المستهدف',

    // ── Notifications ──
    noNotifications: 'لا توجد إشعارات بعد',
    markRead: 'تحديد كمقروء',

    // ── Settings ──
    profileSettings: 'إعدادات الملف الشخصي',
    currentPassword: 'كلمة المرور الحالية',
    newPassword: 'كلمة المرور الجديدة',
    confirmNewPassword: 'تأكيد كلمة المرور الجديدة',
    saveSettings: 'حفظ الإعدادات',

    // ── Misc ──
    backToDashboard: 'العودة للوحة التحكم',
    accessRestricted: 'الوصول مقيّد',
    pageNotFound: 'الصفحة غير موجودة',
    goHome: 'الرئيسية',
  },
} as const;

export type T = typeof t.en;

export function useT(): T {
  const lang = useStore(s => s.lang) as Lang;
  return (t[lang] ?? t.en) as unknown as T;
}
