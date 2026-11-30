package com.srideepam.store.audit;

import java.util.List;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

/** Append-only record of logins and every admin change. */
@Service
public class AuditService {
    interface AuditRepository extends JpaRepository<AuditLog, Long> {}

    private final AuditRepository repo;

    AuditService(AuditRepository repo) {
        this.repo = repo;
    }

    /** Own transaction, so a failed login is recorded even when the caller's work rolls back. */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void record(String actor, String action, String target, String detail, String ipHash) {
        repo.save(new AuditLog(actor, action, target, detail, ipHash));
    }

    @Transactional(readOnly = true)
    public List<AuditLog.View> recent(int limit) {
        return repo.findAll(PageRequest.of(0, Math.min(limit, 200), Sort.by(Sort.Direction.DESC, "id")))
                .map(AuditLog::view).toList();
    }
}
