const promiseMiddleware = () => (next) => (action) => {
  if (action.payload instanceof Promise) {
    action.payload
      .then((res) => console.log("Promise resolved", res))
      .catch((err) => console.error("Promise error", err));
  }
  return next(action);
};

export default promiseMiddleware;