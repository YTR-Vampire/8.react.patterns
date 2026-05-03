import { useState } from "react";
import { SearchBar } from "./search-bar";
import { EventList } from "./event-list";

type GmcEvent = { id: number; title: string; date: string };

const allEvents: GmcEvent[] = [
  { id: 1, title: "GMC Site Tour", date: "Apr 28" },
  { id: 2, title: "SELISE Open House", date: "Apr 30" },
  { id: 3, title: "Cohort 3 Showcase", date: "May 02" },
  { id: 4, title: "Pelsung Site Visit", date: "May 05" },
];

export function EventsTracker() {
  const [query, setQuery] = useState("");

  const filtered = allEvents.filter((e) =>
    e.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <div className="border-b border-gray-200 pb-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Events Tracker</h1>
        <p className="text-sm text-gray-500">
          Showing <span className="text-blue-600 font-bold">{filtered.length} of {allEvents.length}</span> results
        </p>
      </div>

      <SearchBar 
        value={query} 
        onChange={setQuery} 
        onClear={() => setQuery("")} 
      />

      <EventList events={filtered} />
    </div>
  );
}