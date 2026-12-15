import { expect, it } from 'vitest'
import { deployment } from '../../src/config/deployment.mjs'

const env = {
  CONTEXT: 'production', BRANCH: 'main', COMMIT_REF: 'a'.repeat(40), APPROVED_PRODUCTION_SHA: 'a'.repeat(40),
  URL: 'https://site.example', DEPLOY_PRIME_URL: 'https://preview.example',
  PRODUCTION_DB_ORIGIN: 'https://primary.example', PREVIEW_DB_ORIGIN: 'https://test.example',
}

it('requiere la rama y revisión aprobadas para producción', () => {
  expect(deployment(env)).toEqual({ site: env.URL, database: env.PRODUCTION_DB_ORIGIN })
  for (const change of [{ BRANCH: 'develop' }, { APPROVED_PRODUCTION_SHA: undefined },
    { COMMIT_REF: 'b'.repeat(40) }, { CONTEXT: 'other' }, { URL: 'http://site.example' }]) {
    expect(() => deployment({ ...env, ...change })).toThrow()
  }
})

it.each(['branch-deploy', 'deploy-preview'])('aísla %s de producción', CONTEXT => {
  const preview = { ...env, CONTEXT, APPROVED_PRODUCTION_SHA: undefined }
  expect(deployment(preview)).toEqual({ site: env.DEPLOY_PRIME_URL, database: env.PREVIEW_DB_ORIGIN })
  for (const change of [{ DEPLOY_PRIME_URL: env.URL }, { PREVIEW_DB_ORIGIN: env.PRODUCTION_DB_ORIGIN + '/' },
    { PREVIEW_DB_ORIGIN: undefined }, { PREVIEW_DB_ORIGIN: 'https://test.example/path' }]) {
    expect(() => deployment({ ...preview, ...change })).toThrow()
  }
})
