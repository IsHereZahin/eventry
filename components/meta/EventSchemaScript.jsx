function formatDateWithOffset(date) {
  const pad = (n) => n.toString().padStart(2, '0');

  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());

  const offset = -date.getTimezoneOffset();
  const sign = offset >= 0 ? "+" : "-";
  const absOffset = Math.abs(offset);
  const offsetHours = pad(Math.floor(absOffset / 60));
  const offsetMinutes = pad(absOffset % 60);

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${sign}${offsetHours}:${offsetMinutes}`;
}

export default function EventSchemaScript({ event }) {
  const today = new Date();

  // Make copies so original doesn't get mutated
  const startDate = new Date(today);
  startDate.setHours(19, 0, 0, 0); // 7:00 PM
  const endDate = new Date(today);
  endDate.setHours(21, 0, 0, 0);   // 9:00 PM

  const formattedData = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event?.name || "Unnamed Event",
    "startDate": formatDateWithOffset(startDate),
    "endDate": formatDateWithOffset(endDate),
    description: event?.details || "No description provided",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: event?.location || "Online",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Demo Street 123",
        addressLocality: "Demo City",
        postalCode: "12345",
        addressRegion: "Demo Region",
        addressCountry: "BD"
      }
    },
    image: [
      event?.imageUrl || "https://example.com/photos/1x1/photo.jpg"
    ],
    offers: {
      "@type": "Offer",
      url: `https://example.com/details/${event?.id}`,
      price: event?.price || 0,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      validFrom: new Date().toISOString()
    },
    performer: {
      "@type": "PerformingGroup",
      name: event?.organizer || "Unknown Performer"
    },
    organizer: {
      "@type": "Organization",
      name: "Learn with Sumit",
      url: "https://learnwithsumit.com/"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(formattedData, null, 2),
      }}
    />
  );
}