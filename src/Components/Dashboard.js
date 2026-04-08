import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";

const Dashboard = () => {

  // ✅ User
  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  // ✅ Dashboard summary
  const [summary, setSummary] = useState({});

  // ✅ Expense state
  const [expense, setExpense] = useState({
    amount: "",
    category: "",
  });

  // ✅ Income state
  const [income, setIncome] = useState("");

  // ✅ Fetch dashboard
  const fetchDashboard = useCallback(async () => {
  try {
    const res = await axios.get(
      `http://localhost:8080/dashboard/${userId}/4`
    );
    setSummary(res.data);
  } catch (error) {
    console.error(error);
  }
}, [userId]);

  // ✅ Load dashboard on page load
  useEffect(() => {
    if (userId) {
      fetchDashboard();
    }
  }, [userId, fetchDashboard]);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  // ✅ Handle expense input
  const handleExpenseChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  };

  // ✅ Add Expense
  const handleAddExpense = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/transactions/addtransaction", {
        amount: expense.amount,
        type: "EXPENSE",
        category: expense.category,
        date: new Date().toISOString().split("T")[0],
        userId: userId
      });

      alert("Expense added!");
      setExpense({ amount: "", category: "" });
      fetchDashboard();

    } catch (error) {
      console.error(error);
    }
  };

  // ✅ Add Income
  const handleAddIncome = async () => {
    try {
      await axios.post("http://localhost:8080/transactions/addtransaction", {
        amount: income,
        type: "INCOME",
        category: "Salary",
        date: new Date().toISOString().split("T")[0],
        userId: userId
      });

      alert("Income added!");
      setIncome("");
      fetchDashboard();

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-400 p-6">

      {/* 🔝 Header */}
      <div className="flex justify-between items-center mb-8 text-white">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200"
        >
          Logout
        </button>
      </div>

      {/* 📊 Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">

        <div className="bg-white p-6 rounded-2xl shadow-xl text-center">
          <h2 className="text-gray-500">Income</h2>
          <p className="text-2xl font-bold text-green-500">
            ₹{summary.totalIncome || 0}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-xl text-center">
          <h2 className="text-gray-500">Expense</h2>
          <p className="text-2xl font-bold text-red-500">
            ₹{summary.totalExpense || 0}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-xl text-center">
          <h2 className="text-gray-500">Balance</h2>
          <p className="text-2xl font-bold text-blue-500">
            ₹{summary.balance || 0}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-xl text-center">
          <h2 className="text-gray-500">Remaining Budget</h2>
          <p className="text-2xl font-bold text-purple-500">
            ₹{summary.remainingBudget || 0}
          </p>
        </div>

      </div>

      {/* 💰 Add Income */}
      <div className="bg-white p-6 rounded-2xl shadow-xl mb-6 max-w-md">
        <h2 className="text-xl font-bold mb-4">Add Income</h2>

        <input
          type="number"
          placeholder="Enter Income"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded-lg"
        />

        <button
          onClick={handleAddIncome}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
        >
          Add Income
        </button>
      </div>

      {/* 💸 Add Expense */}
      <div className="bg-white p-6 rounded-2xl shadow-xl mb-10 max-w-md">
        <h2 className="text-xl font-bold mb-4">Add Expense</h2>

        <form onSubmit={handleAddExpense}>
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={expense.amount}
            onChange={handleExpenseChange}
            required
            className="w-full mb-4 px-4 py-2 border rounded-lg"
          />

          <input
            type="text"
            name="category"
            placeholder="Category (Food, Travel...)"
            value={expense.category}
            onChange={handleExpenseChange}
            required
            className="w-full mb-4 px-4 py-2 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
          >
            Add Expense
          </button>
        </form>
      </div>

      {/* 📂 Category Summary */}
      <div className="bg-white p-6 rounded-2xl shadow-xl">
        <h2 className="text-xl font-bold mb-4">Category Summary</h2>

        {summary.categorySummary &&
          Object.entries(summary.categorySummary).map(([key, value]) => (
            <div key={key} className="flex justify-between border-b py-2">
              <span>{key}</span>
              <span className="font-semibold">₹{value}</span>
            </div>
          ))}
      </div>

    </div>
  );
};

export default Dashboard;