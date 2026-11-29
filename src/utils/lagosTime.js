/**
 * Formats a time as it is in Lagos, whatever the visitor's own time zone,
 * e.g. "03:45 PM GMT+1". Used by the footer and the Contact page.
 */
export const lagosTime = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Africa/Lagos",
  timeZoneName: "short",
});
