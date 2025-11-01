import React, { useState } from "react";

// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: false },
//   { id: 3, description: "Charger", quantity: 1, packed: true },
// ];

export default function App() {
  const [items, setItems] = useState([]);

  function handleAddItem(item) {
    setItems((items) => [...items, item]);
  }
  function handleDeleteItem(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }
  function resetitems(id) {
    setItems([]);
  }
  function handleToogle(id) {
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  return (
    <div className="app">
      <Logo />
      <Form onAddItem={handleAddItem} />
      <PackingList
        items={items}
        Reset={resetitems}
        onDeleteitem={handleDeleteItem}
        packeditem={handleToogle}
      />
      <Stats items={items} />
    </div>
  );
}

function Form({ onAddItem }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();
    if (!description) return;

    const newItem = {
      id: Date.now(),
      description,
      quantity,
      packed: false,
    };

    onAddItem(newItem);

    // reset form
    setDescription("");
    setQuantity(1);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <p>
        What do you need for your 😎 trip?
        <span style={{ fontSize: "x-large" }}>🧳</span>
      </p>
      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="items..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button style={{ color: "white", marginBottom: "17px" }}>Add</button>
    </form>
  );
}

function PackingList({ items, onDeleteitem, packeditem, Reset }) {
  const [sortBy, setSortBy] = useState("input");

  let sortedItems = items;

  if (sortBy === "description") {
    sortedItems = items
      .slice()
      .sort((a, b) => a.description.localeCompare(b.description));
  } else if (sortBy === "packed") {
    sortedItems = items
      .slice()
      .sort((a, b) => Number(a.packed) - Number(b.packed));
  }

  return (
    <div>
      <div className="list">
        <ul>
          {sortedItems.map((item) => (
            <li key={item.id}>
              <span
                style={item.packed ? { textDecoration: "line-through" } : {}}
              >
                <input
                  type="checkbox"
                  checked={item.packed}
                  onChange={() => packeditem(item.id)}
                />
                {item.quantity} {item.description}
                <button
                  className="delete"
                  onClick={() => onDeleteitem(item.id)}
                >
                  ❌
                </button>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="list">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="input">Sort by input order</option>
          <option value="description">Sort by description</option>
          <option value="packed">Sort by packed status</option>
        </select>
        <button onClick={() => Reset()}>Reset</button>
      </div>
    </div>
  );
}

function Stats({ items }) {
  const total = items.length;
  if (total === 0) {
    return (
      <p className="stats">
        <em>Start adding some items to your packing list🚀</em>
      </p>
    );
  }
  const packed = items.filter((i) => i.packed).length;
  const percentage = total > 0 ? Math.round((packed / total) * 100) : 0;
  return (
    <footer className="stats">
      <em>
        {percentage === 100
          ? "you got Everything Ready! let's ✈️"
          : `💼 You have ${total} items on your list, and you already packed ${packed}
        (${percentage}%)`}
      </em>
    </footer>
  );
}

function Logo() {
  return (
    <div className="logo">
      <h1>
        <i>🌴🚢 LETS GO ✈️💼</i>
      </h1>
    </div>
  );
}
