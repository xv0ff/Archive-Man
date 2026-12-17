export class Timestamp {
    private static readonly FORMATTERS = {
        t: new Intl.DateTimeFormat(undefined, {
            hour: "numeric",
            minute: "2-digit"
        }),

        T: new Intl.DateTimeFormat(undefined, {
            hour: "numeric",
            minute: "2-digit",
            second: "2-digit"
        }),

        d: new Intl.DateTimeFormat(undefined, {
            month: "numeric",
            day: "numeric",
            year: "numeric"
        }),

        D: new Intl.DateTimeFormat(undefined, {
            month: "long",
            day: "numeric",
            year: "numeric"
        }),

        f: new Intl.DateTimeFormat(undefined, {
            month: "long",
            day: "numeric",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit"
        }),

        F: new Intl.DateTimeFormat(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit"
        }),

        R: new Intl.RelativeTimeFormat(undefined, {
            numeric: "always"
        })
    };

    public static t(timestamp: number) {
        return this.FORMATTERS.t.format(timestamp * 1_000);
    }

    public static T(timestamp: number) {
        return this.FORMATTERS.T.format(timestamp * 1_000);
    }

    public static d(timestamp: number) {
        return this.FORMATTERS.d.format(timestamp * 1_000);
    }

    public static D(timestamp: number) {
        return this.FORMATTERS.D.format(timestamp * 1_000);
    }

    public static f(timestamp: number) {
        return this.FORMATTERS.f.format(timestamp * 1_000);
    }

    public static F(timestamp: number) {
        return this.FORMATTERS.F.format(timestamp * 1_000);
    }

    public static R(timestamp: number) {
        const seconds = timestamp - Date.now() / 1_000;
        const absolute = Math.abs(seconds);

        if (absolute < 60)
            return this.FORMATTERS.R.format(Math.round(seconds), "second");

        if (absolute < 3600)
            return this.FORMATTERS.R.format(Math.round(seconds / 60), "minute");

        if (absolute < 86400)
            return this.FORMATTERS.R.format(Math.round(seconds / 3_600), "hour");

        if (absolute < 2592000)
            return this.FORMATTERS.R.format(Math.round(seconds / 86_400), "day");

        if (absolute < 31536000)
            return this.FORMATTERS.R.format(Math.round(seconds / 2_592_000), "month");

        return this.FORMATTERS.R.format(Math.round(seconds / 31_536_000), "year");
    }
}
