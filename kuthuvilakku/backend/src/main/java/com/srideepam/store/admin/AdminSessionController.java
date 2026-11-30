package com.srideepam.store.admin;

import com.srideepam.store.audit.AuditLog;
import com.srideepam.store.audit.AuditService;
import com.srideepam.store.common.ClientIp;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.security.Principal;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.security.web.csrf.CsrfTokenRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/admin")
class AdminSessionController {
    private final AdminAuthService auth;
    private final SecurityContextRepository contexts;
    private final CsrfTokenRepository csrf;
    private final AuditService audit;
    private final ClientIp ip;

    AdminSessionController(AdminAuthService auth, SecurityContextRepository contexts, CsrfTokenRepository csrf,
                           AuditService audit, ClientIp ip) {
        this.auth = auth;
        this.contexts = contexts;
        this.csrf = csrf;
        this.audit = audit;
        this.ip = ip;
    }

    record Login(@NotBlank @Size(max = 40) String username,
                 @NotBlank @Size(max = 128) String password,
                 @Pattern(regexp = "^$|^\\d{6}$") String code) {}

    record Me(String username, boolean twoFactor) {}

    record Code(@NotBlank @Pattern(regexp = "^\\d{6}$") String code) {}

    record PasswordChange(@NotBlank @Size(max = 128) String current, @NotBlank @Size(max = 128) String next) {}

    /** The admin page calls this first; it sets the XSRF-TOKEN cookie that later writes must echo back. */
    @GetMapping("/csrf")
    Map<String, String> csrf(CsrfToken token) {
        return Map.of("headerName", token.getHeaderName(), "token", token.getToken());
    }

    @PostMapping("/session")
    Me login(@Valid @RequestBody Login body, HttpServletRequest req, HttpServletResponse res) {
        String user = auth.login(body.username().trim(), body.password(), body.code(), ip.hash(req));
        // new session id on login (no session fixation), and a fresh CSRF token
        req.getSession(true);
        req.changeSessionId();
        csrf.saveToken(null, req, res);
        var authn = UsernamePasswordAuthenticationToken.authenticated(user, null, List.of(new SimpleGrantedAuthority("ROLE_ADMIN")));
        SecurityContext ctx = SecurityContextHolder.createEmptyContext();
        ctx.setAuthentication(authn);
        SecurityContextHolder.setContext(ctx);
        contexts.saveContext(ctx, req, res);
        return new Me(user, auth.totpEnabled(user));
    }

    @GetMapping("/me")
    Me me(Principal who) {
        return new Me(who.getName(), auth.totpEnabled(who.getName()));
    }

    @DeleteMapping("/session")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void logout(HttpServletRequest req, HttpServletResponse res, Principal who) {
        audit.record(who.getName(), "LOGOUT", null, null, ip.hash(req));
        HttpSession s = req.getSession(false);
        if (s != null) s.invalidate();
        SecurityContextHolder.clearContext();
        csrf.saveToken(null, req, res);
    }

    @PostMapping("/totp/setup")
    Map<String, String> totpSetup(Principal who) {
        return Map.of("otpauthUri", auth.startTotp(who.getName()));
    }

    @PostMapping("/totp/confirm")
    Me totpConfirm(@Valid @RequestBody Code body, Principal who, HttpServletRequest req) {
        auth.confirmTotp(who.getName(), body.code(), ip.hash(req));
        return new Me(who.getName(), true);
    }

    @PostMapping("/password")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void password(@Valid @RequestBody PasswordChange body, Principal who, HttpServletRequest req) {
        auth.changePassword(who.getName(), body.current(), body.next(), ip.hash(req));
    }

    @GetMapping("/audit")
    List<AuditLog.View> audit(@RequestParam(defaultValue = "100") int limit) {
        return audit.recent(Math.max(1, limit));
    }
}
