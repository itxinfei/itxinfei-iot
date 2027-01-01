package com.itxinfei.iot.util;

import java.util.regex.Pattern;

/**
 * InfluxQL 查询参数的转义与校验工具。
 *
 * <p>背景：本服务多处用字符串拼接构造 InfluxQL（AlarmServiceImpl#queryAlarmLog、
 * ReportServiceImpl 各趋势/统计方法），入参来自 Controller 的 @RequestParam / @PathVariable，
 * 属于外部可控输入。InfluxDB 的 java client 不支持参数绑定，只能在拼接前做转义或格式校验。</p>
 *
 * <p>用法约定：</p>
 * <ul>
 *   <li>时间条件（time &gt;= / &lt;=）→ {@link #time(String)}，格式不符直接抛异常</li>
 *   <li>单引号字面量条件（tag = '...'）→ {@link #literal(String)}</li>
 *   <li>正则匹配条件（tag =~ /.../）→ {@link #regex(String)}</li>
 * </ul>
 */
public final class InfluxQlSafe {

    /** 时间参数允许格式：2020-09-19 或 2020-09-19 09:58 / 2020-09-19 09:58:34.926（与现有调用方传参一致） */
    private static final Pattern TIME =
            Pattern.compile("^\\d{4}-\\d{2}-\\d{2}([ T]\\d{2}:\\d{2}(:\\d{2})?(\\.\\d+)?)?$");

    private InfluxQlSafe() {
    }

    /**
     * 校验时间参数；不合法直接抛 {@link IllegalArgumentException}，避免注入 time 条件。
     */
    public static String time(String v) {
        if (v == null || !TIME.matcher(v).matches()) {
            throw new IllegalArgumentException("非法的时间参数: " + v);
        }
        return v;
    }

    /**
     * 单引号字符串字面量（用于 {@code tag = '...'}）：转义反斜杠与单引号。
     */
    public static String literal(String v) {
        if (v == null) {
            return "";
        }
        return v.replace("\\", "\\\\").replace("'", "\\'");
    }

    /**
     * 正则匹配值（用于 {@code tag =~ /.../}）：转义正则元字符，使其按字面参与匹配。
     * 对不含元字符的常规名称（数字 ID、英文标识）行为与原来完全一致。
     */
    public static String regex(String v) {
        if (v == null) {
            return "";
        }
        StringBuilder sb = new StringBuilder(v.length() + 8);
        for (int i = 0; i < v.length(); i++) {
            char c = v.charAt(i);
            if ("\\^$.|?*+()[]{}".indexOf(c) >= 0) {
                sb.append('\\');
            }
            sb.append(c);
        }
        return sb.toString();
    }
}
