export const fetchQuote = () => async (dispatch) => {
  dispatch({ type: "QUOTE_LOADING" });

  try {
    const res = await fetch("https://api.quotable.io/random");
    const data = await res.json();
    dispatch({ type: "QUOTE_SUCCESS", payload: data.content });
  } catch {
    dispatch({ type: "QUOTE_ERROR", payload: "Failed to fetch quote" });
  }
};