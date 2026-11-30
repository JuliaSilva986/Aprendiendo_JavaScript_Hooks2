import { memo } from "react";

function ProductList({
  products,
  onRemove,
  onIncrease,
  onDecrease
}) {
  if (products.length === 0) {
    return (
      <p className="empty-message">
        No hay productos en el inventario.
      </p>
    );
  }

  return (
    <div className="product-list">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <div className="product-info">
            <h3>{product.name}</h3>

            <p>${product.price.toFixed(2)} por unidad</p>

            {product.quantity === 0 && (
              <span className="out-of-stock">
                Sin existencias
              </span>
            )}
          </div>

          <div className="product-actions">
            <button
              className="quantity-button"
              aria-label={`Reducir cantidad de ${product.name}`}
              onClick={() => onDecrease(product.id)}
              disabled={product.quantity === 0}
            >
              -
            </button>

            <span>{product.quantity}</span>

            <button
              className="quantity-button"
              aria-label={`Aumentar cantidad de ${product.name}`}
              onClick={() => onIncrease(product.id)}
            >
              +
            </button>

            <button
              className="delete-button"
              onClick={() => onRemove(product.id)}
            >
              Eliminar
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default memo(ProductList);