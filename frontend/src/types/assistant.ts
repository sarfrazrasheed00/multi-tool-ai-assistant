export type QueryRequest = {
  query: string
}

export type QueryResponse = {
  query: string
  response: string
  toolsUsed: string[]
  status: 'success' | 'unsupported' | 'error'
}