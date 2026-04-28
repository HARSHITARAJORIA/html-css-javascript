import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import productReducer from "./ProductReducer";

const store = createStore(
  productReducer,
  applyMiddleware(thunk)
);

export default store;