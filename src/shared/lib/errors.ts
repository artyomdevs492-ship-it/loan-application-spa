export function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === 'AbortError'
}

export function resolveErrorMessage(error: unknown, fallbackMessage: string) {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallbackMessage
}
