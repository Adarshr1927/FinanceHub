// Global error handling middleware
// Express calls this automatically whenever next(error) is used
// or when an error is thrown inside an async route (caught by our try/catch)

const errorHandler = (err, req, res, next) => {
  console.log("ERROR:", err.message);

  // If a status code was already set on the response, use it, otherwise default to 500
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Something went wrong on the server",
  });
};

module.exports = errorHandler;
