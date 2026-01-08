export const fetchWeather = (city) => async (dispatch) => {
  dispatch({ type: "WEATHER_LOADING" });

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.20&current_weather=true`
    );
    const data = await res.json();
    dispatch({ type: "WEATHER_SUCCESS", payload: data.current_weather });
  } catch {
    dispatch({ type: "WEATHER_ERROR", payload: "Weather fetch failed" });
  }
};