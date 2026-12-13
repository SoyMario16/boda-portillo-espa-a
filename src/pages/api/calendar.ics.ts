import type { APIRoute } from 'astro'
import { eventDetails } from '../../config/event-details'
import { calendarResponse } from '../../server/services/calendarResponse'

export const prerender = false
export const GET: APIRoute = () => calendarResponse(eventDetails.calendar)
