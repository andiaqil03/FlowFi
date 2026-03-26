import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getExpenses } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const { token } = useAuth();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const response = await getExpenses(token);
        setExpenses(response.data);
      } catch (err) {
        console.error('Error fetching expenses:', err);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchExpenses();
    }
  }, [token]);

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const categoryData = expenses.reduce((acc, exp) => {
    const existing = acc.find((item) => item.category === exp.category);
    if (existing) {
      existing.amount += exp.amount;
    } else {
      acc.push({ category: exp.category, amount: exp.amount });
    }
    return acc;
  }, []);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-100 p-4 rounded-lg">
          <p className="text-gray-600">Total Expenses</p>
          <p className="text-3xl font-bold text-blue-600">${totalExpenses.toFixed(2)}</p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg">
          <p className="text-gray-600">Total Transactions</p>
          <p className="text-3xl font-bold text-green-600">{expenses.length}</p>
        </div>
        <div className="bg-purple-100 p-4 rounded-lg">
          <p className="text-gray-600">This Month</p>
          <p className="text-3xl font-bold text-purple-600">$0.00</p>
        </div>
        <div className="bg-orange-100 p-4 rounded-lg">
          <p className="text-gray-600">Budget Left</p>
          <p className="text-3xl font-bold text-orange-600">$0.00</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-bold mb-4">Expenses by Category</h2>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="amount" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p>No expenses yet</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
