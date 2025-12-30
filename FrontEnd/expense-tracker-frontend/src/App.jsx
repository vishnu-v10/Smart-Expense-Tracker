import { useEffect, useState } from "react";
import "./App.css";
import "./ChartSetup";
import ChartComponent from "./ChartComponent";
import {
  getAllExpenses,
  addExpense,
  updateExpense,
  deleteExpense
} from "./Services/ExpenseService";

const App = () => {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ title: "", amount: "", date: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = () => {
    getAllExpenses().then(res => setExpenses(res.data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { ...form, amount: Number(form.amount) };

    if (editId) {
      updateExpense(editId, payload).then(fetchExpenses);
    } else {
      addExpense(payload).then(fetchExpenses);
    }

    setForm({ title: "", amount: "", date: "" });
    setEditId(null);
  };

  const totalAmount = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="app">
      <h1 className="header">Smart Expense Tracker</h1>

      {/* TOP SECTION */}
      <div className="top-section">
        <div className="total-card">
          <span>Total Spent</span>
          <strong>₹ {totalAmount}</strong>
        </div>

        <form className="add-card" onSubmit={handleSubmit}>
          <input
            placeholder="Title"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={e => setForm({ ...form, amount: e.target.value })}
            required
          />
          <input
            type="date"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            required
          />
          <button type="submit">
            {editId ? "Update" : "Add"}
          </button>
        </form>
      </div>

      {/* CHART */}
      <div className="chart-section">
        <h2>Expenses Chart</h2>
        <ChartComponent expenses={expenses} />
      </div>

      {/* TABLE */}
      <div className="table-section">
        <h2>Expense History</h2>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map(e => (
              <tr key={e.id}>
                <td>{e.title}</td>
                <td>₹ {e.amount}</td>
                <td>{new Date(e.date).toLocaleDateString()}</td>
                <td>
                  <button
                    className="edit"
                    onClick={() => {
                      setForm(e);
                      setEditId(e.id);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="delete"
                    onClick={() => deleteExpense(e.id).then(fetchExpenses)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

function App() {
  const expenses = [
    { title: "Food", amount: 300 },
    { title: "Travel", amount: 150 },
    { title: "Shopping", amount: 500 },
    { title: "Rent", amount: 800 },
    { title: "Bills", amount: 200 },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Expense Analytics</h2>
      <ChartComponent expenses={expenses} />
    </div>
  );
}

export default App;
