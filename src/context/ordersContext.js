import { createContext, useReducer } from "react";
import { orderRows } from "../datatablesource";

const INITIAL_STATE = {
  orders: orderRows,
};

export const OrdersContext = createContext(INITIAL_STATE);

const ordersReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ORDER":
      return {
        ...state,
        orders: [...state.orders, action.payload],
      };
    case "DELETE_ORDER":
      return {
        ...state,
        orders: state.orders.filter((order) => order.id !== action.payload),
      };
    case "UPDATE_ORDER_STATUS":
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload.id
            ? { ...order, status: action.payload.status }
            : order
        ),
      };
    default:
      return state;
  }
};

export const OrdersContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(ordersReducer, INITIAL_STATE);

  return (
    <OrdersContext.Provider value={{ orders: state.orders, dispatch }}>
      {children}
    </OrdersContext.Provider>
  );
};
