package com.srideepam.store.config;

import com.srideepam.store.common.ClientIp;
import com.srideepam.store.security.BodySizeFilter;
import com.srideepam.store.security.RateLimitFilter;
import java.util.List;
import org.springframework.boot.actuate.autoconfigure.security.servlet.EndpointRequest;
import org.springframework.boot.actuate.health.HealthEndpoint;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.argon2.Argon2PasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.csrf.CsrfTokenRequestAttributeHandler;
import org.springframework.security.web.header.writers.ReferrerPolicyHeaderWriter;
import org.springframework.security.web.header.writers.StaticHeadersWriter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    /** Public order endpoints carry no session, so CSRF does not apply to them. */
    static final String[] PUBLIC_POSTS = {"/api/v1/orders", "/api/v1/orders/preview", "/api/v1/enquiries"};

    @Bean
    SecurityFilterChain filterChain(HttpSecurity http, CookieCsrfTokenRepository csrfRepo,
                                    SecurityContextRepository contextRepo) throws Exception {
        http
            .cors(Customizer.withDefaults())
            .csrf(c -> c.csrfTokenRepository(csrfRepo)
                    .csrfTokenRequestHandler(new CsrfTokenRequestAttributeHandler())
                    .ignoringRequestMatchers(PUBLIC_POSTS))
            .securityContext(s -> s.securityContextRepository(contextRepo))
            .authorizeHttpRequests(a -> a
                    .requestMatchers(HttpMethod.GET, "/api/v1/products", "/api/v1/products/*", "/api/v1/orders/track").permitAll()
                    .requestMatchers(HttpMethod.POST, PUBLIC_POSTS).permitAll()
                    .requestMatchers(HttpMethod.GET, "/api/v1/admin/csrf").permitAll()
                    .requestMatchers(HttpMethod.POST, "/api/v1/admin/session").permitAll()
                    .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                    // health is served on the private management port only; Caddy also blocks /actuator
                    .requestMatchers(EndpointRequest.to(HealthEndpoint.class)).permitAll()
                    .requestMatchers("/error").permitAll()
                    .anyRequest().denyAll())
            .sessionManagement(s -> s
                    .sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
                    .sessionFixation(f -> f.changeSessionId()))
            .formLogin(AbstractHttpConfigurer::disable)
            .httpBasic(AbstractHttpConfigurer::disable)
            .logout(AbstractHttpConfigurer::disable)
            .requestCache(AbstractHttpConfigurer::disable)
            .exceptionHandling(e -> e
                    .authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED))
                    .accessDeniedHandler((req, res, ex) -> res.sendError(HttpStatus.FORBIDDEN.value())))
            .headers(h -> h
                    .contentSecurityPolicy(c -> c.policyDirectives("default-src 'none'; frame-ancestors 'none'; base-uri 'none'"))
                    .httpStrictTransportSecurity(t -> t.includeSubDomains(true).maxAgeInSeconds(31_536_000))
                    .referrerPolicy(r -> r.policy(ReferrerPolicyHeaderWriter.ReferrerPolicy.NO_REFERRER))
                    .frameOptions(f -> f.deny())
                    .addHeaderWriter(new StaticHeadersWriter("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()"))
                    .addHeaderWriter(new StaticHeadersWriter("Cross-Origin-Opener-Policy", "same-origin")));
        return http.build();
    }

    @Bean
    CookieCsrfTokenRepository csrfTokenRepository(org.springframework.core.env.Environment env) {
        CookieCsrfTokenRepository repo = CookieCsrfTokenRepository.withHttpOnlyFalse(); // the admin page reads it and echoes it in X-XSRF-TOKEN
        boolean secure = Boolean.parseBoolean(env.getProperty("server.servlet.session.cookie.secure", "true"));
        repo.setCookieCustomizer(c -> c.sameSite("Strict").secure(secure).path("/"));
        return repo;
    }

    @Bean
    SecurityContextRepository securityContextRepository() {
        return new HttpSessionSecurityContextRepository();
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return Argon2PasswordEncoder.defaultsForSpringSecurity_v5_8(); // Argon2id, 16 MB, as OWASP recommends
    }

    @Bean
    CorsConfigurationSource corsConfigurationSource(AppProperties props) {
        CorsConfiguration c = new CorsConfiguration();
        c.setAllowedOrigins(props.corsOrigins());
        c.setAllowedMethods(List.of("GET", "POST", "PATCH", "PUT", "DELETE"));
        c.setAllowedHeaders(List.of("Content-Type", "Idempotency-Key", "X-XSRF-TOKEN"));
        c.setAllowCredentials(true);
        c.setMaxAge(3600L);
        UrlBasedCorsConfigurationSource src = new UrlBasedCorsConfigurationSource();
        src.registerCorsConfiguration("/api/**", c);
        return src;
    }

    // These run before Spring Security so floods are dropped as early and cheaply as possible.
    @Bean
    FilterRegistrationBean<RateLimitFilter> rateLimitFilter(AppProperties props, ClientIp ip) {
        var reg = new FilterRegistrationBean<>(new RateLimitFilter(props, ip));
        reg.addUrlPatterns("/api/*");
        reg.setOrder(Ordered.HIGHEST_PRECEDENCE + 10);
        return reg;
    }

    @Bean
    FilterRegistrationBean<BodySizeFilter> bodySizeFilter() {
        var reg = new FilterRegistrationBean<>(new BodySizeFilter());
        reg.addUrlPatterns("/api/*");
        reg.setOrder(Ordered.HIGHEST_PRECEDENCE + 20);
        return reg;
    }
}
