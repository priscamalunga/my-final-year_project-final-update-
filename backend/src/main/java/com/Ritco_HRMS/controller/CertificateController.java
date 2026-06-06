// package com.Ritco_HRMS.controller;

// import com.Ritco_HRMS.model.Certificate;
// import com.Ritco_HRMS.service.CertificateService;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;

// @RestController
// @RequestMapping("/api/certificates")
// @CrossOrigin("*")
// public class CertificateController {

//     private final CertificateService certificateService;

//     public CertificateController(CertificateService certificateService) {
//         this.certificateService = certificateService;
//     }

//     // ✅ FIXED: method name matches service
//     @GetMapping
//     public List<Certificate> getAll() {
//         return certificateService.getAll();
//     }

//     // ✅ You DON'T have getById in service → add it OR remove this
//     @GetMapping("/{id}")
//     public Certificate getById(@PathVariable Long id) {
//         return certificateService.getAll()
//                 .stream()
//                 .filter(c -> c.getCertificateId().equals(id))
//                 .findFirst()
//                 .orElse(null);
//     }

//     @DeleteMapping("/{id}")
//     public void delete(@PathVariable Long id) {
//         certificateService.delete(id);
//     }
// }

package com.Ritco_HRMS.controller;

import com.Ritco_HRMS.model.Certificate;
import com.Ritco_HRMS.service.CertificateService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/certificates")
@CrossOrigin("*")
public class CertificateController {

    private final CertificateService certificateService;

    public CertificateController(CertificateService certificateService) {
        this.certificateService = certificateService;
    }

    @GetMapping
    public ResponseEntity<List<Certificate>> getAll() {
        return ResponseEntity.ok(certificateService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Certificate> getById(@PathVariable Long id) {
        Certificate cert = certificateService.getById(id);
        if (cert == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(cert);
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<Certificate>> getByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(certificateService.getByEmployee(employeeId));
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<Certificate>> getByType(@PathVariable String type) {
        return ResponseEntity.ok(certificateService.getByType(type));
    }

    @PostMapping("/for-employee/{employeeId}")
    public ResponseEntity<Certificate> generateForEmployee(
            @PathVariable Long employeeId,
            @RequestParam String type,
            @RequestParam String generatedBy,
            @RequestParam(required = false) String notes) {
        
        Certificate cert = certificateService.generateForEmployee(employeeId, type, notes, generatedBy);
        return ResponseEntity.status(HttpStatus.CREATED).body(cert);
    }

    @PostMapping("/for-recruitment/{recruitmentId}")
    public ResponseEntity<Certificate> generateFromRecruitment(
            @PathVariable Long recruitmentId,
            @RequestParam String generatedBy) {
        
        Certificate cert = certificateService.generateFromRecruitment(recruitmentId, generatedBy);
        return ResponseEntity.status(HttpStatus.CREATED).body(cert);
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Map<String, String>> getDownloadInfo(@PathVariable Long id) {
        Certificate cert = certificateService.getById(id);
        if (cert == null) {
            return ResponseEntity.notFound().build();
        }
        
        Map<String, String> response = new HashMap<>();
        response.put("referenceNumber", cert.getReferenceNumber());
        response.put("type", cert.getType());
        response.put("recipientName", cert.getRecipientName());
        response.put("issueDate", cert.getIssueDate().toString());
        response.put("position", cert.getPosition() != null ? cert.getPosition() : "");
        response.put("department", cert.getDepartment() != null ? cert.getDepartment() : "");
        response.put("additionalNotes", cert.getAdditionalNotes() != null ? cert.getAdditionalNotes() : "");
        
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        certificateService.delete(id);
        return ResponseEntity.noContent().build();
    }
}