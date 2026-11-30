import { useState, useRef } from "react";

function ProductForm({ onAddProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("1");

  const inputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const productPrice = Number(price);
    const productQuantity = Number(quantity);

    if (
      !name.trim() ||
      !Number.isFinite(productPrice) ||
      productPrice <= 0 ||
      !Number.isInteger(productQuantity) ||
      productQuantity <= 0
    ) {
      return;
    }

    const newProduct = {
      id: crypto.randomUUID(),
      name: name.trim(),
      price: productPrice,
      quantity: productQuantity
    };

    onAddProduct(newProduct);

    setName("");
    setPrice("");
    setQuantity("1");

    inputRef.current.focus();
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Agregar producto</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Nombre del producto"
        aria-label="Nombre del producto"
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
      />

      <div className="form-row">
        <input
          type="number"
          placeholder="Precio"
          aria-label="Precio"
          min="0.01"
          step="0.01"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Cantidad"
          aria-label="Cantidad"
          min="1"
          step="1"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
          required
        />
      </div>

      <button type="submit" className="add-button">
        + Agregar producto
      </button>
    </form>
  );
}

export default ProductForm;