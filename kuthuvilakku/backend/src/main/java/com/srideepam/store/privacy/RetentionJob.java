package com.srideepam.store.privacy;

import com.srideepam.store.config.AppProperties;
import java.sql.Timestamp;
import java.time.Duration;
import java.time.Instant;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Removes personal details once we no longer need them (DPDP Act 2023: keep data only as long as the purpose needs).
 * Order amounts and items stay for accounts; name, phone and address are blanked.
 */
@Component
class RetentionJob {
    private static final Logger log = LoggerFactory.getLogger(RetentionJob.class);
    private final JdbcTemplate jdbc;
    private final AppProperties.Retention cfg;

    RetentionJob(JdbcTemplate jdbc, AppProperties props) {
        this.jdbc = jdbc;
        this.cfg = props.retention();
    }

    @Scheduled(cron = "0 30 3 * * *", zone = "Asia/Kolkata")
    @Transactional
    public void run() {
        Timestamp orderCut = Timestamp.from(Instant.now().minus(Duration.ofDays(cfg.orderDays())));
        Timestamp enquiryCut = Timestamp.from(Instant.now().minus(Duration.ofDays(cfg.enquiryDays())));
        int o = jdbc.update("""
                UPDATE customer_order SET customer_name = 'anonymised', phone = '', address = '', pincode = '000000',
                  notes = NULL, client_ip_hash = NULL, anonymised = TRUE
                WHERE anonymised = FALSE AND created_at < ?""", orderCut);
        int e = jdbc.update("""
                UPDATE enquiry SET name = 'anonymised', phone = '', business = NULL, notes = NULL,
                  client_ip_hash = NULL, anonymised = TRUE
                WHERE anonymised = FALSE AND created_at < ?""", enquiryCut);
        int a = jdbc.update("DELETE FROM audit_log WHERE created_at < now() - interval '2 years'");
        log.info("retention run: {} orders and {} enquiries anonymised, {} audit rows removed", o, e, a);
    }
}
