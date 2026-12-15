import { envField } from 'astro/config';

export const envSchema = {
  WEDDING_TIMEZONE: envField.string({
    context: 'client',
    access: 'public',
    default: 'America/Guatemala',
  }),
  SITE_URL: envField.string({ context: 'server', access: 'public', optional: true }),
  EXPECTED_SUPABASE_ORIGIN: envField.string({ context: 'server', access: 'public', optional: true }),
  SUPABASE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
  SUPABASE_PUBLISHABLE_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
  SUPABASE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
  INVITATION_EVENT_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
  INVITATION_RATE_LIMIT_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
  INVITATION_DELIVERY_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
  WHATSAPP_NUMBER: envField.string({ context: 'server', access: 'secret', optional: true }),
};
