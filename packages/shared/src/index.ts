export interface HealthResponse {
  status: 'ok'
}

export function createHealthResponse(): HealthResponse {
  return { status: 'ok' }
}
