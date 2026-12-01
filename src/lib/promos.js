const weekdayFormat = new Intl.DateTimeFormat("en-ZA", {
  weekday: "long",
  timeZone: "Africa/Johannesburg",
});

const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Johannesburg",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function johannesburgToday(date = new Date()) {
  const parts = dayFormat.formatToParts(date);
  const get = (type) => parts.find((part) => part.type === type)?.value || "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function johannesburgWeekday(date = new Date()) {
  return weekdayFormat.format(date);
}

export function isCurrentPromotion(promo, date = new Date()) {
  if (!promo || promo.hidden) return false;
  const weekdays = Array.isArray(promo.weekdays) ? promo.weekdays.filter(Boolean) : [];
  if (weekdays.length && !weekdays.includes(johannesburgWeekday(date))) return false;
  const today = johannesburgToday(date);
  if (promo.start && today < promo.start) return false;
  if (promo.end && today > promo.end) return false;
  return true;
}

export function currentPromotions(promotions, date = new Date()) {
  return (promotions || []).filter((promo) => isCurrentPromotion(promo, date));
}

export function promoWhen(promo) {
  const weekdays = Array.isArray(promo.weekdays) ? promo.weekdays.filter(Boolean) : [];
  const dates = [promo.start, promo.end].filter(Boolean);
  if (weekdays.length && dates.length) {
    return `${weekdays.join(", ")} · ${promo.start || "any time"} to ${promo.end || "open"}`;
  }
  if (weekdays.length === 1) return `Every ${weekdays[0]}`;
  if (weekdays.length > 1) return weekdays.join(", ");
  if (promo.start && promo.end) return `${promo.start} to ${promo.end}`;
  if (promo.start) return `From ${promo.start}`;
  if (promo.end) return `Until ${promo.end}`;
  return "On now";
}
