export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export const notFound = (req, res) => res.status(404).json({ message: 'Route not found.' });

export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let { message } = err;
  if (err.name === 'ValidationError' || err.name === 'CastError') status = 400;
  if (err.code === 11000) [status, message] = [409, 'That email is already registered.'];
  if (status === 500) {
    console.error(err);
    message = 'Something went wrong on the server.';
  }
  res.status(status).json({ message });
}
