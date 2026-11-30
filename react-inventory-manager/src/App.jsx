import { useReducer, useCallback, useMemo } from "react";

import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

import {
  inventoryReducer,
  initialState
} from "./reducers/inventoryReducer";

import "./App.css";

function App() {
  const [products, dispatch] = useReducer(
    inventoryReducer,
    initialState
  );

  const addProduct = useCallback((product) => {
    dispatch({
      type: "ADD_PRODUCT",
      payload: product
    });
  }, []);

  const removeProduct = useCallback((id) => {
    dispatch({
      type: "REMOVE_PRODUCT",
      payload: id
    });
  }, []);

  const increaseQuantity = useCallback((id) => {
    dispatch({
      type: "INCREASE_QUANTITY",
      payload: id
    });
  }, []);

  const decreaseQuantity = useCallback((id) => {
    dispatch({
      type: "DECREASE_QUANTITY",
      payload: id
    });
  }, []);

  const totalQuantity = useMemo(() => {
    return products.reduce(
      (total, product) => total + product.quantity,
      0
    );
  }, [products]);

  const totalValue = useMemo(() => {
    return products.reduce(
      (total, product) =>
        total + product.price * product.quantity,
      0
    );
  }, [products]);

  return (
    <main className="inventory-container">
      <header className="header">
        <div className="logo">📦</div>
        <h1>Inventory Manager</h1>
        <p>Panel de gestión de productos</p>
      </header>

      <section className="statistics">
        <div className="stat-card">
          <p>Productos</p>
          <h2>{products.length}</h2>
        </div>

        <div className="stat-card">
          <p>Unidades</p>
          <h2>{totalQuantity}</h2>
        </div>

        <div className="stat-card">
          <p>Valor total</p>
          <h2>
            {totalValue.toLocaleString("es-MX", {
              style: "currency",
              currency: "MXN"
            })}
          </h2>
        </div>
      </section>

      <ProductForm onAddProduct={addProduct} />

      <section className="inventory-section">
        <h2>Inventario actual</h2>

        <ProductList
          products={products}
          onRemove={removeProduct}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
        />
      </section>

      <footer>
        React · Advanced Hooks · Inventory Manager
      </footer>
    </main>
  );
}

export default App;