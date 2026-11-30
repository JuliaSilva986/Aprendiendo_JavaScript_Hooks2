export const initialState = [
  { id: 1, name: "Teclado", price: 450, quantity: 3 },
  { id: 2, name: "Mouse", price: 250, quantity: 5 },
  { id: 3, name: "Monitor", price: 3200, quantity: 2 }
];

export function inventoryReducer(state, action) {
  switch (action.type) {
    case "ADD_PRODUCT":
      return [...state, action.payload];

    case "REMOVE_PRODUCT":
      return state.filter(
        (product) => product.id !== action.payload
      );

    case "INCREASE_QUANTITY":
      return state.map((product) =>
        product.id === action.payload
          ? { ...product, quantity: product.quantity + 1 }
          : product
      );

    case "DECREASE_QUANTITY":
      return state.map((product) =>
        product.id === action.payload
          ? {
              ...product,
              quantity: Math.max(0, product.quantity - 1)
            }
          : product
      );

    default:
      return state;
  }
}