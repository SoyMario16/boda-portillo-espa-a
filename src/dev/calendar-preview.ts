import type { APIRoute } from 'astro'
import { calendarResponse } from '../server/services/calendarResponse'
import { eventFixture } from './event-fixture'

export const GET: APIRoute = () => calendarResponse(eventFixture.calendar)
