export const fetchUsers = () => {
  return async (dispatch) => {
    dispatch({ type: "FETCH_START" });

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    ); // side effect

    const data = await response.json();

    dispatch({
      type: "FETCH_SUCCESS",
      payload: data,
    });
  };
};