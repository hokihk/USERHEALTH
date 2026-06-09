import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const passwordHash = await bcrypt.hash('Password123!', 12);

  // ── 5 Users (one per role) ───────────────────────────────────────────────
  const [adminUser, doctorUser, labUser, lawyerUser, empUser] = await Promise.all([
    prisma.user.upsert({
      where: { email: 'admin@userhealth.com' },
      update: {},
      create: { name: 'Admin User', email: 'admin@userhealth.com', password: passwordHash, role: 'ADMIN' },
    }),
    prisma.user.upsert({
      where: { email: 'doctor@userhealth.com' },
      update: {},
      create: { name: 'Dr. Sarah Miller', email: 'doctor@userhealth.com', password: passwordHash, role: 'DOCTOR' },
    }),
    prisma.user.upsert({
      where: { email: 'lab@userhealth.com' },
      update: {},
      create: { name: 'Lab Technician', email: 'lab@userhealth.com', password: passwordHash, role: 'LAB' },
    }),
    prisma.user.upsert({
      where: { email: 'lawyer@userhealth.com' },
      update: {},
      create: { name: 'James Wilson', email: 'lawyer@userhealth.com', password: passwordHash, role: 'LAWYER' },
    }),
    prisma.user.upsert({
      where: { email: 'emp@userhealth.com' },
      update: {},
      create: { name: 'Alex Johnson', email: 'emp@userhealth.com', password: passwordHash, role: 'EMPLOYEE' },
    }),
  ]);
  console.log('  + 5 users created');

  // ── 1 Doctor record ──────────────────────────────────────────────────────
  const doctor = await prisma.doctor.upsert({
    where: { email: 'doctor@userhealth.com' },
    update: {},
    create: {
      name: 'Dr. Sarah Miller',
      email: 'doctor@userhealth.com',
      specialty: 'Occupational Medicine',
      license: 'MD-OCC-001',
    },
  });
  console.log('  + 1 doctor record created');

  // ── 10 Employees across 4 companies ─────────────────────────────────────
  const employeeData = [
    { name: 'Alex Johnson',     email: 'alex.j@apex.com',        jobTitle: 'Software Engineer',   company: 'Apex Tech Corp',    department: 'Engineering', riskLevel: 'LOW'    as const, status: 'FIT'           as const, age: 28, site: 'HQ',       team: 'Team 1' },
    { name: 'Maria Garcia',     email: 'maria.g@apex.com',       jobTitle: 'Data Analyst',         company: 'Apex Tech Corp',    department: 'Analytics',   riskLevel: 'LOW'    as const, status: 'FIT'           as const, age: 31, site: 'HQ',       team: 'Team 2' },
    { name: 'James Chen',       email: 'james.c@cyberdyne.com',  jobTitle: 'Field Technician',     company: 'Cyberdyne Systems', department: 'Operations',  riskLevel: 'HIGH'   as const, status: 'UNFIT'         as const, age: 34, site: 'Site B',   team: 'Team 1' },
    { name: 'Priya Patel',      email: 'priya.p@initech.com',    jobTitle: 'Quality Manager',      company: 'Initech Systems',   department: 'QA',          riskLevel: 'MEDIUM' as const, status: 'FIT'           as const, age: 37, site: 'HQ',       team: 'Team 3' },
    { name: 'David Williams',   email: 'david.w@biolabs.com',    jobTitle: 'Lab Researcher',       company: 'BioLabs Global',    department: 'Research',    riskLevel: 'MEDIUM' as const, status: 'PENDING'       as const, age: 40, site: 'Lab',      team: 'Team 1' },
    { name: 'Emma Thompson',    email: 'emma.t@apex.com',        jobTitle: 'Project Manager',      company: 'Apex Tech Corp',    department: 'PMO',         riskLevel: 'LOW'    as const, status: 'FIT'           as const, age: 43, site: 'HQ',       team: 'Team 2' },
    { name: 'Carlos Rodriguez', email: 'carlos.r@cyberdyne.com', jobTitle: 'Energy Specialist',    company: 'Cyberdyne Systems', department: 'Field Ops',   riskLevel: 'HIGH'   as const, status: 'WAITING_REVIEW' as const, age: 46, site: 'Site C',   team: 'Team 3' },
    { name: 'Aisha Mohammed',   email: 'aisha.m@initech.com',    jobTitle: 'Systems Admin',        company: 'Initech Systems',   department: 'IT',          riskLevel: 'LOW'    as const, status: 'FIT'           as const, age: 29, site: 'HQ',       team: 'Team 1' },
    { name: 'Liu Wei',          email: 'liu.w@cyberdyne.com',    jobTitle: 'Mechanical Engineer',  company: 'Cyberdyne Systems', department: 'Engineering', riskLevel: 'MEDIUM' as const, status: 'PENDING'       as const, age: 32, site: 'Site B',   team: 'Team 2' },
    { name: 'Sophie Martin',    email: 'sophie.m@biolabs.com',   jobTitle: 'Biosafety Officer',    company: 'BioLabs Global',    department: 'Safety',      riskLevel: 'HIGH'   as const, status: 'UNFIT'         as const, age: 35, site: 'Lab',      team: 'Team 3' },
  ];

  const employees = await Promise.all(
    employeeData.map((e) =>
      prisma.employee.upsert({
        where: { email: e.email },
        update: {},
        create: {
          ...e,
          lastExamDate: new Date(Date.now() - Math.floor(Math.random() * 180) * 24 * 60 * 60 * 1000),
        },
      })
    )
  );
  console.log(`  + ${employees.length} employees created`);

  // ── 5 Medical Exams (various statuses) ──────────────────────────────────
  const exam1 = await prisma.medicalExam.create({
    data: {
      employeeId: employees[0].id,
      status: 'COMPLETED',
      decision: 'FIT_TO_WORK',
      decisionNotes: 'Employee is in good health. Cleared for all duties.',
      completedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
  });

  const exam2 = await prisma.medicalExam.create({
    data: {
      employeeId: employees[2].id,
      status: 'LAB_REQUIRED',
      notes: 'Elevated noise exposure detected. Blood work required.',
    },
  });

  const exam3 = await prisma.medicalExam.create({
    data: {
      employeeId: employees[4].id,
      status: 'REVIEWING',
      notes: 'Lab results received. Under doctor review.',
    },
  });

  const exam4 = await prisma.medicalExam.create({
    data: {
      employeeId: employees[6].id,
      status: 'PENDING',
      notes: 'Annual occupational health check.',
    },
  });

  const exam5 = await prisma.medicalExam.create({
    data: {
      employeeId: employees[9].id,
      status: 'COMPLETED',
      decision: 'UNFIT_FOR_WORK',
      decisionNotes: 'Chemical exposure levels above threshold. Restricted from lab access.',
      completedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    },
  });
  console.log('  + 5 medical exams created');

  // ── 3 Lab Requests ───────────────────────────────────────────────────────
  const lab1 = await prisma.labRequest.create({
    data: {
      examId: exam2.id,
      employeeId: employees[2].id,
      testType: 'Complete Blood Count',
      priority: 'URGENT',
      status: 'PENDING',
      notes: 'Check for lead exposure markers.',
      requestedBy: doctorUser.id,
    },
  });

  const lab2 = await prisma.labRequest.create({
    data: {
      examId: exam3.id,
      employeeId: employees[4].id,
      testType: 'Pulmonary Function Test',
      priority: 'NORMAL',
      status: 'IN_PROGRESS',
      notes: 'Baseline respiratory assessment.',
      requestedBy: doctorUser.id,
      processedBy: labUser.id,
    },
  });

  const lab3 = await prisma.labRequest.create({
    data: {
      examId: exam5.id,
      employeeId: employees[9].id,
      testType: 'Toxicology Screen',
      priority: 'EMERGENCY',
      status: 'RESULT_UPLOADED',
      notes: 'Chemical exposure screen.',
      resultFile: 'toxicology-sophie-martin.pdf',
      interpretation: 'Benzene levels at 3x safe threshold. Immediate removal from exposure environment recommended.',
      requestedBy: doctorUser.id,
      processedBy: labUser.id,
      completedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    },
  });
  console.log('  + 3 lab requests created');

  // ── 3 Appointments (SCHEDULED) ───────────────────────────────────────────
  await Promise.all([
    prisma.appointment.create({
      data: {
        employeeId: employees[4].id,
        doctorId: doctor.id,
        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
        status: 'SCHEDULED',
        notes: 'Follow-up after pulmonary function test results.',
      },
    }),
    prisma.appointment.create({
      data: {
        employeeId: employees[6].id,
        doctorId: doctor.id,
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'SCHEDULED',
        notes: 'Annual mandatory occupational health review.',
      },
    }),
    prisma.appointment.create({
      data: {
        employeeId: employees[8].id,
        doctorId: doctor.id,
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        status: 'SCHEDULED',
        notes: 'Pre-employment medical clearance.',
      },
    }),
  ]);
  console.log('  + 3 appointments created');

  // ── 2 Certificates (ACTIVE) ──────────────────────────────────────────────
  await Promise.all([
    prisma.certificate.create({
      data: {
        employeeId: employees[0].id,
        examId: exam1.id,
        issuedBy: doctorUser.id,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
        status: 'ACTIVE',
      },
    }),
    prisma.certificate.create({
      data: {
        employeeId: employees[3].id,
        examId: exam1.id,
        issuedBy: doctorUser.id,
        expiryDate: new Date(Date.now() + 300 * 24 * 60 * 60 * 1000),
        status: 'ACTIVE',
      },
    }),
  ]);
  console.log('  + 2 certificates created');

  // ── 2 Legal Cases ────────────────────────────────────────────────────────
  await Promise.all([
    prisma.legalCase.create({
      data: {
        employeeId: employees[2].id,
        title: 'Occupational Noise Exposure Claim',
        description: 'Employee claims hearing loss due to prolonged exposure to industrial noise above OSHA limits at Site B.',
        status: 'OPEN',
        riskLevel: 'HIGH',
        openedAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      },
    }),
    prisma.legalCase.create({
      data: {
        employeeId: employees[9].id,
        title: 'Chemical Exposure Compensation',
        description: 'Resolved claim for benzene exposure. Settlement reached. Employee reassigned to non-hazardous role.',
        status: 'CLOSED',
        riskLevel: 'HIGH',
        openedAt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
        closedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        closedBy: lawyerUser.id,
      },
    }),
  ]);
  console.log('  + 2 legal cases created');

  // ── 3 Audit Log Entries ──────────────────────────────────────────────────
  await Promise.all([
    prisma.auditLog.create({
      data: {
        userId: adminUser.id,
        action: 'CREATE',
        resource: 'Employee',
        resourceId: employees[0].id,
        details: { name: employees[0].name, company: employees[0].company },
        ip: '127.0.0.1',
      },
    }),
    prisma.auditLog.create({
      data: {
        userId: doctorUser.id,
        action: 'UPDATE',
        resource: 'MedicalExam',
        resourceId: exam1.id,
        details: { decision: 'FIT_TO_WORK', status: 'COMPLETED' },
        ip: '127.0.0.1',
      },
    }),
    prisma.auditLog.create({
      data: {
        userId: labUser.id,
        action: 'UPDATE',
        resource: 'LabRequest',
        resourceId: lab3.id,
        details: { status: 'RESULT_UPLOADED', testType: 'Toxicology Screen' },
        ip: '127.0.0.1',
      },
    }),
  ]);
  console.log('  + 3 audit log entries created');

  // ── 3 Notifications ──────────────────────────────────────────────────────
  await Promise.all([
    prisma.notification.create({
      data: {
        userId: doctorUser.id,
        type: 'LAB_RESULT',
        title: 'Lab Result Uploaded',
        message: `Toxicology screen results are ready for ${employees[9].name}.`,
        employeeId: employees[9].id,
        read: false,
      },
    }),
    prisma.notification.create({
      data: {
        userId: adminUser.id,
        type: 'EXAM_DECISION',
        title: 'Medical Decision Issued',
        message: `${employees[9].name} declared UNFIT_FOR_WORK.`,
        employeeId: employees[9].id,
        read: false,
      },
    }),
    prisma.notification.create({
      data: {
        userId: lawyerUser.id,
        type: 'CASE_UPDATE',
        title: 'Legal Case Opened',
        message: `New occupational exposure case opened for ${employees[2].name}.`,
        employeeId: employees[2].id,
        read: true,
        readAt: new Date(),
      },
    }),
  ]);
  console.log('  + 3 notifications created');

  console.log('\n✅ Database seeded successfully!\n');
  console.log('Login credentials (password: Password123!):');
  console.log('  admin@userhealth.com   → Admin');
  console.log('  doctor@userhealth.com  → Doctor');
  console.log('  lab@userhealth.com     → Lab Technician');
  console.log('  lawyer@userhealth.com  → Lawyer');
  console.log('  emp@userhealth.com     → Employee');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
