import React from 'react';
import { Card } from './card';

type GmcEvent = { id: number; title: string; date: string };

type EventListProps = {
  events: GmcEvent[];
};

export const EventList = ({ events }: EventListProps) => {
  if (events.length === 0) return <p className="text-sm text-gray-500 mt-4 italic">No matches found</p>;

  return (
    <div className="grid gap-3 mt-6">
      {events.map((event) => (
        <Card key={event.id}>
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-800">{event.title}</span>
            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
              {event.date}
            </span>
          </div>
        </Card>
      ))}
    </div>
  );
};