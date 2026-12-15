import { build } from 'astro'
import { deployment } from '../src/config/deployment.mjs'

const config = deployment(process.env)
process.env.SITE_URL = config.site
process.env.EXPECTED_SUPABASE_ORIGIN = config.database
await build({})
