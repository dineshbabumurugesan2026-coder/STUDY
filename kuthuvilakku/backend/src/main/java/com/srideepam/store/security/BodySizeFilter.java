package com.srideepam.store.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import org.springframework.web.filter.OncePerRequestFilter;

/** Rejects large or chunked bodies before they are read. Our largest real request is a few KB. */
public class BodySizeFilter extends OncePerRequestFilter {
    static final long MAX_BYTES = 32 * 1024;

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res, FilterChain chain)
            throws ServletException, IOException {
        String method = req.getMethod();
        boolean hasBody = "POST".equals(method) || "PUT".equals(method) || "PATCH".equals(method);
        if (hasBody) {
            long len = req.getContentLengthLong();
            if (len < 0 || len > MAX_BYTES) {
                res.sendError(len < 0 ? 411 : 413);
                return;
            }
            String ct = req.getContentType();
            if (len > 0 && (ct == null || !ct.toLowerCase().startsWith("application/json"))) {
                res.sendError(415);
                return;
            }
        }
        chain.doFilter(req, res);
    }
}
