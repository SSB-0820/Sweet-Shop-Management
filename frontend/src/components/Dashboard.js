import { useEffect, useState } from "react";
import {
  getSweets,
  purchaseSweet,
  searchSweets,
  addSweet,
  updateSweet,
  deleteSweet
} from "../services/sweetService";
import { getUserRole } from "../utils/auth";

function Dashboard({ onLogout }) {
  const [sweets, setSweets] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: ""
  });

  const role = getUserRole();
  const isAdmin = role === "admin";

  const loadSweets = async () => {
    const res = await getSweets();
    setSweets(res.data);
  };

  useEffect(() => {
    loadSweets();
  }, []);

  const search = async () => {
    const params = {};
    if (name) params.name = name;
    if (category) params.category = category;
    if (min) params.min = min;
    if (max) params.max = max;

    const res = await searchSweets(params);
    setSweets(res.data);
  };

  const buy = async (id) => {
    await purchaseSweet(id);
    loadSweets();
  };

  const add = async () => {
    await addSweet({
      name: form.name,
      category: form.category,
      price: Number(form.price),
      quantity: Number(form.quantity)
    });
    setForm({ name: "", category: "", price: "", quantity: "" });
    loadSweets();
  };

  return (
    <div className="dashboard">
      <div className="top-bar">
        <div className="dashboard-title">Available Sweets</div>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      <div className="search-bar">
        <input
          className="search-input"
          placeholder="Search name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="search-input"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          className="search-input"
          placeholder="Min Price"
          value={min}
          onChange={(e) => setMin(e.target.value)}
        />

        <input
          className="search-input"
          placeholder="Max Price"
          value={max}
          onChange={(e) => setMax(e.target.value)}
        />

        <button className="search-btn" onClick={search}>
          Search
        </button>
      </div>

      {isAdmin && (
        <div className="admin-form">
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            placeholder="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <input
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />
          <input
            placeholder="Qty"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          />

          <button className="admin-btn" onClick={add}>
            Add Sweet
          </button>
        </div>
      )}

      <div className="sweet-grid">
        {sweets.map((s) => (
          <div className="sweet-card" key={s._id}>
            <div className="sweet-name">{s.name}</div>
            <div className="sweet-category">{s.category}</div>
            <div className="sweet-price">₹{s.price}</div>
            <div className="sweet-qty">Stock: {s.quantity}</div>

            <button
              className="buy-btn"
              disabled={s.quantity === 0}
              onClick={() => buy(s._id)}
            >
              Purchase
            </button>

            {isAdmin && (
              <>
                <button
                  className="admin-btn"
                  onClick={() =>
                    updateSweet(s._id, { price: s.price + 5 })
                  }
                >
                  Update Price
                </button>

                <button
                  className="admin-btn delete-btn"
                  onClick={() => {
                    deleteSweet(s._id);
                    loadSweets();
                  }}
                >
                  Delete
                </button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;