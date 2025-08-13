import moment from "moment-timezone";

type DurationUnit = "day" | "month" | "year" | "hour" | "minute" | "second";

interface MomentBeforeAfterOptions {
  type: "before" | "after";
  duration?: number;
  durationType?: DurationUnit;
  format?: string;
}

export const useTimeZone = "Asia/Kolkata";
export const useDefaultFormat = "dddd, MMM DD YYYY HH:mm:ss";

export function momentCurrent(format: string = useDefaultFormat) {
  return moment().tz(useTimeZone).format(format);
}

export function momentDateTimeUnix(date: string, dateFormat: string) {
  const dateTime = moment.tz(date, dateFormat, useTimeZone);
  return dateTime.unix();
}

export function momentUnixDateTime(
  unix: number,
  format: string = useDefaultFormat
) {
  const dateTime = moment.unix(unix).tz(useTimeZone).format(format);
  return dateTime;
}

export function momentBeforeAfter({
  type,
  duration = 1,
  durationType = "day",
  format = useDefaultFormat,
}: MomentBeforeAfterOptions): string {
  const dateTime = moment().tz(useTimeZone);

  const modified =
    type === "before"
      ? dateTime.subtract(duration, durationType)
      : dateTime.add(duration, durationType);

  return modified.format(format);
}
