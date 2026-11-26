
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: "",
    brand: ""
  });

  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch products from database through backend
  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:3000/products");
      const data = await response.json();

      if (response.ok) {
        setProducts(data.data);
      }
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Saving product...");

    try {
      const response = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          quantity: Number(form.quantity)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add product");
      }

      setMessage("Product added successfully!");

      setForm({
        name: "",
        category: "",
        price: "",
        quantity: "",
        brand: ""
      });

      // Refresh product list after adding
      fetchProducts();

    } catch (error) {
      setMessage(error.message || "Something went wrong");
    }
  };

return (
  <div className="app">
    {/* Header */}
    <header className="header">
      <h2>Product Management System</h2>
      <p>Manage your products easily</p>
    </header>

    {/* Main Content */}
    <main className="page">
      <div className="form-card">
        <h1>Add New Product</h1>
        <p>Enter product details to add it to your inventory.</p>

        <form onSubmit={handleSubmit}>
          <label>Product Name</label>
          <input name="name" value={form.name} onChange={handleChange} placeholder="Enter product name" required />

          <label>Category</label>
          <input name="category" value={form.category} onChange={handleChange} placeholder="Enter category" required />

          <label>Price (₹)</label>
          <input type="number" name="price" value={form.price} onChange={handleChange} placeholder="Enter price" min="0" required />

          <label>Quantity</label>
          <input type="number" name="quantity" value={form.quantity} onChange={handleChange} placeholder="Enter quantity" min="0" required />

          <label>Brand</label>
          <input name="brand" value={form.brand} onChange={handleChange} placeholder="Enter brand name" required />

          <button type="submit">Add Product</button>
        </form>

        {message && <div className="message">{message}</div>}
      </div>

      <div className="product-list">
        <h2>Added Products ({products.length})</h2>

        {products.length === 0 ? (
          <p className="empty">No products added yet.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Quantity</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>{product.name}</td>
                    <td>{product.category}</td>
                    <td>{product.brand}</td>
                    <td>₹{product.price}</td>
                    <td>{product.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>

    {/* Footer */}
    <footer className="footer">
      <p>© 2026 Product Management System. All rights reserved.</p>
    </footer>
  </div>
)
}

export default App;
