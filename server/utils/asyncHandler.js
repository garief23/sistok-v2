// Wraps an async controller so thrown errors are passed to Express's
// error middleware instead of crashing the process / hanging the request.
module.exports = function asyncHandler(fn) {
  return function (req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
