export const fetchProducts = () => {
  return async (dispatch) => {
    dispatch({ type: "FETCH_PRODUCTS_START" });

    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();

    dispatch({
      type: "FETCH_PRODUCTS_SUCCESS",
      payload: data,
    });
  };
};