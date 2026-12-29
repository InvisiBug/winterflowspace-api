import { data } from "src/lib/testResponses/gym-groupResponse";
import { Booking } from "src/lib/types";

export const gymGroup = (): Booking[][] => {
  const classes = data.pageProps.classes
    .filter(({ name, classType }) => name.toLowerCase() !== "kickstart session" && classType.toLowerCase() !== "induction")
    .map(({ startTime, durationMinutes }) => {
      const startDate = new Date(startTime);
      const endDate = new Date(startDate.getTime() + durationMinutes * 60_000);
      const start = `${String(startDate.getHours()).padStart(2, "0")}:${String(startDate.getMinutes()).padStart(2, "0")}`;
      const end = `${String(endDate.getHours()).padStart(2, "0")}:${String(endDate.getMinutes()).padStart(2, "0")}`;

      return {
        date: startDate.toDateString(),
        booking: { start, free: false, end },
      };
    });

  const bookingsByDay = new Map<string, Booking[]>();
  for (const { date, booking } of classes) {
    const dailyBookings = bookingsByDay.get(date) ?? [];
    dailyBookings.push(booking);
    bookingsByDay.set(date, dailyBookings);
  }

  const bookings: Booking[][] = [];
  bookingsByDay.forEach((dailyBookings) => bookings.push(dailyBookings));

  return bookings;
};
