package com.srideepam.store.security;

import com.srideepam.store.common.ClientIp;
import com.srideepam.store.config.AppProperties;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.time.Duration;
import org.springframework.web.filter.OncePerRequestFilter;

/** Per-IP limits. Tighter limits on the endpoints that write data or check passwords. */
public class RateLimitFilter extends OncePerRequestFilter {
    private final ClientIp clientIp;
    private final RateLimiter general;
    private final RateLimiter orders;
    private final RateLimiter enquiries;
    private final RateLimiter track;
    private final RateLimiter login;

    public RateLimitFilter(AppProperties props, ClientIp clientIp) {
        var r = props.rateLimits();
        this.clientIp = clientIp;
        this.general = new RateLimiter(r.generalPerMinute(), Duration.ofMinutes(1));
        this.orders = new RateLimiter(r.ordersPer10min(), Duration.ofMinutes(10));
        this.enquiries = new RateLimiter(r.enquiriesPer10min(), Duration.ofMinutes(10));
        this.track = new RateLimiter(r.trackPer10min(), Duration.ofMinutes(10));
        this.login = new RateLimiter(r.loginPer15min(), Duration.ofMinutes(15));
    }

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        String ip = clientIp.of(req);
        String path = req.getRequestURI();
        boolean post = "POST".equals(req.getMethod());

        long wait = general.tryAcquire(ip);
        if (wait == 0 && post && path.equals("/api/v1/orders")) wait = orders.tryAcquire(ip);
        if (wait == 0 && post && path.equals("/api/v1/enquiries")) wait = enquiries.tryAcquire(ip);
        if (wait == 0 && path.startsWith("/api/v1/orders/track")) wait = track.tryAcquire(ip);
        if (wait == 0 && post && path.equals("/api/v1/admin/session")) wait = login.tryAcquire(ip);

        if (wait > 0) {
            res.setStatus(429);
            res.setHeader("Retry-After", Long.toString(wait));
            res.setContentType("application/problem+json");
            res.getWriter().write("{\"title\":\"Too many requests\",\"status\":429,\"code\":\"rate_limited\",\"detail\":\"Please wait "
                    + wait + " seconds and try again.\"}");
            return;
        }
        chain.doFilter(req, res);
    }
}
