import { ApiErrorBody } from '../types/api'

export class ApiRequestError extends Error {
  public readonly status: number
  public readonly error: string | undefined

  constructor({ message, statusCode, error }: ApiErrorBody) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = statusCode
    this.error = error
  }
}
