function httpsOrigin(value) {
  const url = URL.parse(value ?? '')
  if (!url || url.protocol !== 'https:' || url.href !== url.origin + '/' || url.port ||
      url.hostname === 'localhost' || !url.hostname.includes('.')) {
    throw new Error('Se requiere un origen HTTPS sin ruta, credenciales ni parámetros.')
  }
  return url.origin
}

/** @param {Record<string, string | undefined>} env */
export function deployment(env) {
  const production = env.CONTEXT === 'production'
  if (!production && !['deploy-preview', 'branch-deploy'].includes(env.CONTEXT ?? '')) {
    throw new Error('Contexto de despliegue no admitido.')
  }
  if (production && (env.BRANCH !== 'main' || !/^[0-9a-f]{40}$/.test(env.COMMIT_REF ?? '') ||
    env.APPROVED_PRODUCTION_SHA !== env.COMMIT_REF)) {
    throw new Error('Falta la autorización del commit de main para producción.')
  }
  const primary = httpsOrigin(env.PRODUCTION_DB_ORIGIN)
  const preview = httpsOrigin(env.PREVIEW_DB_ORIGIN)
  const canonical = httpsOrigin(env.URL)
  const site = production ? canonical : httpsOrigin(env.DEPLOY_PRIME_URL)
  if (primary === preview || (!production && site === canonical)) {
    throw new Error('Producción y pruebas deben usar orígenes separados.')
  }
  return { site, database: production ? primary : preview }
}
