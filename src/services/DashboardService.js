// src/services/DashboardService.js
import axios from "axios";

// ✅ Define the base URL of your backend
const BASE_URL = "http://localhost:8080/dashboard";

export const getDashboardSummary = (userId, month) => {
  return axios.get(`${BASE_URL}/${userId}/${month}`);
};

export const getTotalIncome = (userId, month) => {
  return axios.get(`${BASE_URL}/${userId}/${month}/income`);
};

export const getTotalExpense = (userId, month) => {
  return axios.get(`${BASE_URL}/${userId}/${month}/expense`);
};

export const getBalance = (userId, month) => {
  return axios.get(`${BASE_URL}/${userId}/${month}/balance`);
};

export const getBudgetStatus = (userId, month) => {
  return axios.get(`${BASE_URL}/${userId}/${month}/budget`);
};

export const addExpense = (data) => {
  return axios.post("http://localhost:8080/dashboard/add-expense", data);
};