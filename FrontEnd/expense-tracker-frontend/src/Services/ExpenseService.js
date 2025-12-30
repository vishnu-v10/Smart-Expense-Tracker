import axios from "axios";

const BASE_URL = "http://localhost:8080/api/expenses"; // Adjust if your backend URL is different

// Get all expenses
export const getAllExpenses = () => {
  return axios.get(BASE_URL);
};

// Add new expense
export const addExpense = (expense) => {
  return axios.post(BASE_URL, expense);
};

// Update expense
export const updateExpense = (id, expense) => {
  return axios.put(`${BASE_URL}/${id}`, expense);
};

// Delete expense
export const deleteExpense = (id) => {
  return axios.delete(`${BASE_URL}/${id}`);
};
