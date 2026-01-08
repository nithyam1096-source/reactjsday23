import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, simpleThunk } from "./features/users/userThunk";
import { fetchQuote } from "./features/quotes/quoteThunk";
import { fetchJoke } from "./features/jokes/jokeThunk";
import { fetchWeather } from "./features/weather/weatherThunk";

function App() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.users);

  return (
    <div style={{ padding: 20 }}>
      <h1>Day 23 tasks</h1>
      <h1>Redux Thunk Demo</h1>

      <button onClick={() => dispatch(simpleThunk())}>
        Simple Thunk
      </button>

      <button onClick={() => dispatch(fetchUsers())}>
        Fetch Users
      </button>

      <button onClick={() => dispatch(fetchQuote())}>
        Get Quote
      </button>

      <button onClick={() => dispatch(fetchJoke())}>
        Get Joke
      </button>

      <button onClick={() => dispatch(fetchWeather("Delhi"))}>
        Get Weather
      </button>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <ul>
        {data.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;