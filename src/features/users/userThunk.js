import { fetchStart, fetchSuccess, fetchError } from "./userSlice";

export const simpleThunk = () => {
  return () => {
    console.log("Async Action Called");
  };
};

export const fetchUsers = () => async (dispatch) => {
  dispatch(fetchStart());
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    dispatch(fetchSuccess(data));
  } catch (error) {
    dispatch(fetchError("Failed to fetch users"));
  }
};
