package com.srideepam.store.common;

/** Input clean-up for free text. Output is always JSON-encoded; HTML escaping is the client's job. */
public final class Text {
    public static final String NAME_REGEX = "^[\\p{L}\\p{M}][\\p{L}\\p{M} .'&-]*$";

    private Text() {}

    /** Removes control characters (except newline), trims, and collapses runs of spaces. */
    public static String clean(String s) {
        if (s == null) return null;
        String out = s.replaceAll("[\\p{Cntrl}&&[^\\n]]", "").replaceAll("[ \\t]+", " ").trim();
        return out.isEmpty() ? null : out;
    }
}
