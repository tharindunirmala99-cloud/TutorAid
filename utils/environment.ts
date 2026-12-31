// Set per branch in netlify.toml. Empty on production, Deploy Previews and local development.
export const APP_ENV: string = import.meta.env.VITE_APP_ENV ?? '';

export const isTestEnvironment = APP_ENV === 'test' || APP_ENV === 'stage';
