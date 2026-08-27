class AppError extends Error {
  constructor () {
    super()
  }

  static create (message, statusCode, statusText) {
    this.message = message
    this.statusCode = statusCode
    this.statusText = statusText
    return this
  }
}
export {
  AppError
}