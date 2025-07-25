import { getAllEvents } from "@/db/queries";
import EventCard from "./EventCard";

export default async function EventList({ events, search }) {
  const allEvents = await getAllEvents(search);

  if (allEvents.length === 0) {
    return (
      <div className="flex items-center justify-center h-[60vh] text-gray-500 text-lg font-medium">
        No events found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
      {allEvents.map((event) => (
        <EventCard key={event?.id} event={event} />
      ))}
    </div>
  );
}