package com.srideepam.store.admin;

import com.srideepam.store.config.AppProperties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

/** Creates the first admin from ADMIN_USERNAME and ADMIN_INITIAL_PASSWORD, only when there is none yet. */
@Component
class AdminBootstrap implements ApplicationRunner {
    private static final Logger log = LoggerFactory.getLogger(AdminBootstrap.class);
    private final AdminAuthService auth;
    private final AppProperties.Admin cfg;

    AdminBootstrap(AdminAuthService auth, AppProperties props) {
        this.auth = auth;
        this.cfg = props.admin();
    }

    @Override
    public void run(ApplicationArguments args) {
        boolean haveCreds = cfg.username() != null && !cfg.username().isBlank()
                && cfg.initialPassword() != null && !cfg.initialPassword().isBlank();
        if (auth.count() > 0) {
            if (haveCreds) log.warn("An admin already exists. Remove ADMIN_INITIAL_PASSWORD from the environment.");
            return;
        }
        if (!haveCreds) {
            log.warn("No admin account. Set ADMIN_USERNAME and ADMIN_INITIAL_PASSWORD once to create one.");
            return;
        }
        auth.bootstrap(cfg.username().trim(), cfg.initialPassword());
        log.warn("Admin '{}' created. Log in, turn on two-factor login, change the password, then remove ADMIN_INITIAL_PASSWORD.", cfg.username());
    }
}
