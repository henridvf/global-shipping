import { http, HttpResponse } from 'msw';
import events from './data/events.json';

export const handlers = [
  http.get('https://api.maersk.com/track-and-trace-private/events', () => {
    return HttpResponse.json(events);
  }),
];