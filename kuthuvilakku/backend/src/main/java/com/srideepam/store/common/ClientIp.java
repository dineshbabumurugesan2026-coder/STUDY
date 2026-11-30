package com.srideepam.store.common;

import com.srideepam.store.config.AppProperties;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Component;

/**
 * The caller's address. Tomcat's RemoteIpValve has already replaced remoteAddr with the
 * X-Forwarded-For value, but only when the request came through a trusted proxy, so a
 * client cannot spoof it. We store only a peppered hash, never the raw IP.
 */
@Component
public class ClientIp {
    private final String pepper;

    public ClientIp(AppProperties props) {
        this.pepper = props.ipPepper();
    }

    public String of(HttpServletRequest request) {
        return request.getRemoteAddr();
    }

    public String hash(HttpServletRequest request) {
        return Codes.sha256Hex(pepper + "|" + of(request));
    }
}
