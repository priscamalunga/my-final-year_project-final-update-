// package com.Ritco_HRMS.service;

// import com.Ritco_HRMS.model.Certificate;
// import com.Ritco_HRMS.model.Employee;
// import com.Ritco_HRMS.model.Recruitment;
// import com.Ritco_HRMS.repository.CertificateRepository;
// import com.Ritco_HRMS.repository.EmployeeRepository;
// import com.Ritco_HRMS.repository.RecruitmentRepository;
// import org.slf4j.Logger;
// import org.slf4j.LoggerFactory;
// import org.springframework.stereotype.Service;
// import org.springframework.transaction.annotation.Transactional;

// import java.time.LocalDate;
// import java.time.LocalDateTime;
// import java.time.format.DateTimeFormatter;
// import java.util.List;
// import java.util.concurrent.atomic.AtomicLong;

// @Service
// public class CertificateService {

//     private static final Logger log = LoggerFactory.getLogger(CertificateService.class);
//     private static final AtomicLong SEQ = new AtomicLong(1);

//     private final CertificateRepository certificateRepository;
//     private final EmployeeRepository    employeeRepository;
//     private final RecruitmentRepository recruitmentRepository;
//     private final EmailService          emailService;

//     public CertificateService(CertificateRepository certificateRepository,
//                               EmployeeRepository employeeRepository,
//                               RecruitmentRepository recruitmentRepository,
//                               EmailService emailService) {
//         this.certificateRepository = certificateRepository;
//         this.employeeRepository    = employeeRepository;
//         this.recruitmentRepository = recruitmentRepository;
//         this.emailService          = emailService;
//     }

//     // ── Reads ─────────────────────────────────────────────────────────────

//     public List<Certificate> getAll()                            { return certificateRepository.findAll(); }
//     public List<Certificate> getByEmployee(Long employeeId)      { return certificateRepository.findByEmployeeEmployeeId(employeeId); }
//     public List<Certificate> getByRecruitment(Long recruitId)    { return certificateRepository.findByRecruitmentRecruitmentId(recruitId); }
//     public List<Certificate> getByType(String type)              { return certificateRepository.findByType(type); }

//     // ── Auto-generate appointment letter + contract when candidate approved ─

//     @Transactional
//     public Certificate generateFromRecruitment(Long recruitmentId, String generatedBy) {
//         Recruitment r = recruitmentRepository.findById(recruitmentId)
//                 .orElseThrow(() -> new RuntimeException("Recruitment not found: " + recruitmentId));

//         if (!"Approved".equals(r.getFinalStatus())) {
//             throw new IllegalStateException("Candidate is not yet approved");
//         }

//         Certificate cert = new Certificate();
//         cert.setType("Appointment Letter");
//         cert.setRecruitment(r);
//         cert.setRecipientName(r.getFullName());
//         cert.setRecipientEmail(r.getEmail());
//         cert.setPosition(r.getPositionApplied());
//         cert.setIssueDate(LocalDate.now());
//         cert.setReferenceNumber(generateRef("APT"));
//         cert.setGeneratedBy(generatedBy);
//         cert.setStatus("Generated");
//         cert.setGeneratedAt(LocalDateTime.now());

//         Certificate saved = certificateRepository.save(cert);
//         sendCertificateEmail(saved);
//         return saved;
//     }

//     // ── Generate for existing employee ────────────────────────────────────

//     @Transactional
//     public Certificate generateForEmployee(Long employeeId, String type,
//                                            String additionalNotes, String generatedBy) {
//         Employee emp = employeeRepository.findById(employeeId)
//                 .orElseThrow(() -> new RuntimeException("Employee not found: " + employeeId));

//         Certificate cert = new Certificate();
//         cert.setType(type);
//         cert.setEmployee(emp);
//         cert.setRecipientName(emp.getFullName());
//         cert.setRecipientEmail(emp.getEmail());
//         cert.setPosition(emp.getJobTitle());
//         cert.setDepartment(emp.getDepartment());
//         cert.setBranch(emp.getBranch() != null ? emp.getBranch().getBranchName() : null);
//         cert.setIssueDate(LocalDate.now());
//         cert.setReferenceNumber(generateRef(typeCode(type)));
//         cert.setAdditionalNotes(additionalNotes);
//         cert.setGeneratedBy(generatedBy);
//         cert.setStatus("Generated");
//         cert.setGeneratedAt(LocalDateTime.now());

//         Certificate saved = certificateRepository.save(cert);
//         sendCertificateEmail(saved);
//         return saved;
//     }

//     // ── Delete ────────────────────────────────────────────────────────────

//     @Transactional
//     public void delete(Long id) { certificateRepository.deleteById(id); }

//     // ── Helpers ───────────────────────────────────────────────────────────

//     private String generateRef(String prefix) {
//         String year = String.valueOf(LocalDate.now().getYear());
//         return prefix + "-" + year + "-" + String.format("%04d", SEQ.getAndIncrement());
//     }

//     private String typeCode(String type) {
//         return switch (type) {
//             case "Employment Certificate" -> "EMP";
//             case "Leave Certificate"      -> "LVE";
//             case "Contract"               -> "CTR";
//             case "Appointment Letter"     -> "APT";
//             case "Promotion Letter"       -> "PRM";
//             default                       -> "DOC";
//         };
//     }

//     private void sendCertificateEmail(Certificate cert) {
//         if (cert.getRecipientEmail() == null) return;
//         try {
//             String subject = cert.getType() + " – Ritco HRMS";
//             String body = String.format("""
//                 Dear %s,

//                 Please find below your %s issued by Ritco.

//                 Reference : %s
//                 Position  : %s
//                 Issue Date: %s

//                 This document has been generated automatically by the Ritco HR Management System.
//                 If you have any questions, please contact the HR department.

//                 Best regards,
//                 Ritco HR Team
//                 """,
//                 cert.getRecipientName(),
//                 cert.getType(),
//                 cert.getReferenceNumber(),
//                 cert.getPosition() != null ? cert.getPosition() : "—",
//                 cert.getIssueDate()
//             );
//             emailService.sendEmail(cert.getRecipientEmail(), subject, body);
//             cert.setEmailSent(true);
//             cert.setEmailSentAt(LocalDateTime.now());
//             certificateRepository.save(cert);
//         } catch (Exception e) {
//             log.warn("Could not send certificate email to {}: {}", cert.getRecipientEmail(), e.getMessage());
//         }
//     }
// }



package com.Ritco_HRMS.service;

import com.Ritco_HRMS.model.Certificate;
import com.Ritco_HRMS.model.Employee;
import com.Ritco_HRMS.model.Recruitment;
import com.Ritco_HRMS.repository.CertificateRepository;
import com.Ritco_HRMS.repository.EmployeeRepository;
import com.Ritco_HRMS.repository.RecruitmentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class CertificateService {

    private static final Logger log = LoggerFactory.getLogger(CertificateService.class);
    private static final AtomicLong SEQ = new AtomicLong(System.currentTimeMillis() % 10000);

    private final CertificateRepository certificateRepository;
    private final EmployeeRepository    employeeRepository;
    private final RecruitmentRepository recruitmentRepository;
    private final EmailService          emailService;

    public CertificateService(CertificateRepository certificateRepository,
                              EmployeeRepository employeeRepository,
                              RecruitmentRepository recruitmentRepository,
                              EmailService emailService) {
        this.certificateRepository = certificateRepository;
        this.employeeRepository    = employeeRepository;
        this.recruitmentRepository = recruitmentRepository;
        this.emailService          = emailService;
    }

    // ── Reads ─────────────────────────────────────────────────────────────

    public List<Certificate> getAll() { 
        return certificateRepository.findAll(); 
    }
    
    public Certificate getById(Long id) {
        return certificateRepository.findById(id).orElse(null);
    }
    
    public List<Certificate> getByEmployee(Long employeeId) { 
        return certificateRepository.findByEmployeeEmployeeId(employeeId); 
    }
    
    public List<Certificate> getByRecruitment(Long recruitId) { 
        return certificateRepository.findByRecruitmentRecruitmentId(recruitId); 
    }
    
    public List<Certificate> getByType(String type) { 
        return certificateRepository.findByType(type); 
    }

    // ── Auto-generate appointment letter + contract when candidate approved ─

    @Transactional
    public Certificate generateFromRecruitment(Long recruitmentId, String generatedBy) {
        log.info("Generating certificate for recruitment: {}", recruitmentId);
        
        Recruitment r = recruitmentRepository.findById(recruitmentId)
                .orElseThrow(() -> new RuntimeException("Recruitment not found: " + recruitmentId));

        if (!"Approved".equals(r.getFinalStatus())) {
            throw new IllegalStateException("Candidate is not yet approved");
        }

        Certificate cert = new Certificate();
        cert.setType("Appointment Letter");
        cert.setRecruitment(r);
        cert.setRecipientName(r.getFullName());
        cert.setRecipientEmail(r.getEmail());
        cert.setPosition(r.getPositionApplied());
        cert.setIssueDate(LocalDate.now());
        cert.setReferenceNumber(generateRef("APT"));
        cert.setGeneratedBy(generatedBy);
        cert.setStatus("Generated");
        cert.setGeneratedAt(LocalDateTime.now());
        cert.setEmailSent(false);

        Certificate saved = certificateRepository.save(cert);
        sendCertificateEmail(saved);
        return saved;
    }

    // ── Generate for existing employee ────────────────────────────────────

    @Transactional
    public Certificate generateForEmployee(Long employeeId, String type,
                                           String additionalNotes, String generatedBy) {
        log.info("Generating certificate for employee: {}, type: {}", employeeId, type);
        
        Employee emp = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found: " + employeeId));

        Certificate cert = new Certificate();
        cert.setType(type);
        cert.setEmployee(emp);
        cert.setRecipientName(emp.getFullName());
        cert.setRecipientEmail(emp.getEmail());
        cert.setPosition(emp.getJobTitle());
        cert.setDepartment(emp.getDepartment());
        if (emp.getBranch() != null) {
            cert.setBranch(emp.getBranch().getBranchName());
        }
        cert.setIssueDate(LocalDate.now());
        cert.setReferenceNumber(generateRef(typeCode(type)));
        cert.setAdditionalNotes(additionalNotes);
        cert.setGeneratedBy(generatedBy);
        cert.setStatus("Generated");
        cert.setGeneratedAt(LocalDateTime.now());
        cert.setEmailSent(false);

        Certificate saved = certificateRepository.save(cert);
        
        // Send email in a separate thread to avoid blocking
        new Thread(() -> sendCertificateEmail(saved)).start();
        
        return saved;
    }

    // ── Delete ────────────────────────────────────────────────────────────

    @Transactional
    public void delete(Long id) { 
        certificateRepository.deleteById(id); 
    }

    // ── Helpers ───────────────────────────────────────────────────────────

    private String generateRef(String prefix) {
        String year = String.valueOf(LocalDate.now().getYear());
        long seqNum = SEQ.getAndIncrement() % 10000;
        return prefix + "-" + year + "-" + String.format("%04d", seqNum);
    }

    private String typeCode(String type) {
        return switch (type) {
            case "Employment Certificate" -> "EMP";
            case "Leave Certificate"      -> "LVE";
            case "Contract"               -> "CTR";
            case "Appointment Letter"     -> "APT";
            case "Promotion Letter"       -> "PRM";
            default                       -> "DOC";
        };
    }

    private void sendCertificateEmail(Certificate cert) {
        if (cert.getRecipientEmail() == null || cert.getRecipientEmail().isEmpty()) {
            log.warn("No email address for certificate recipient: {}", cert.getRecipientName());
            return;
        }
        
        try {
            String subject = cert.getType() + " from Ritco HRMS";
            String body = String.format("""
                Dear %s,

                Please find below your %s issued by Ritco.

                ─────────────────────────────────────
                Reference Number : %s
                Document Type    : %s
                Position         : %s
                Issue Date       : %s
                Department       : %s
                ─────────────────────────────────────

                %s

                This document has been generated automatically by the Ritco HR Management System.
                You can download the official PDF version from your HR portal.

                Best regards,
                Ritco HR Team
                """,
                cert.getRecipientName(),
                cert.getType(),
                cert.getReferenceNumber(),
                cert.getType(),
                cert.getPosition() != null ? cert.getPosition() : "—",
                cert.getIssueDate(),
                cert.getDepartment() != null ? cert.getDepartment() : "—",
                cert.getAdditionalNotes() != null ? "\nAdditional Notes:\n" + cert.getAdditionalNotes() + "\n" : ""
            );
            
            emailService.sendEmail(cert.getRecipientEmail(), subject, body);
            
            cert.setEmailSent(true);
            cert.setEmailSentAt(LocalDateTime.now());
            certificateRepository.save(cert);
            
            log.info("Certificate email sent successfully to: {}", cert.getRecipientEmail());
        } catch (Exception e) {
            log.error("Could not send certificate email to {}: {}", cert.getRecipientEmail(), e.getMessage(), e);
        }
    }
}