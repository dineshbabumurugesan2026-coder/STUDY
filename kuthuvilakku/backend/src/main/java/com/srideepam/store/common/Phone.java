package com.srideepam.store.common;

import java.util.regex.Pattern;

/** Indian mobile numbers, normalised to +91XXXXXXXXXX. */
public final class Phone {
    public static final String REGEX = "^(\\+?91[\\s-]?)?0?[6-9]\\d{4}[\\s-]?\\d{5}$";
    private static final Pattern P = Pattern.compile(REGEX);

    private Phone() {}

    public static String normalise(String raw) {
        if (raw == null || !P.matcher(raw.trim()).matches()) {
            throw ApiException.badRequest("invalid_phone", "Enter a 10-digit Indian mobile number");
        }
        String digits = raw.replaceAll("\\D", "");
        return "+91" + digits.substring(digits.length() - 10);
    }

    public static String last4(String normalised) {
        return normalised.substring(normalised.length() - 4);
    }
}
