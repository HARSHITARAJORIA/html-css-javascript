const initialState = {
  loading: false,
  users: [],
};

function userReducer(state = initialState, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true };

    case "FETCH_SUCCESS":
      return {
        loading: false,
        users: action.payload,
      };

    default:
      return state;
  }
}

export default userReducer;