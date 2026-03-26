import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="text-center py-20">
        <h1 className="text-5xl font-bold mb-4">💰 Welcome to FlowFi</h1>
        <p className="text-xl text-gray-600 mb-8">
          A smart expense tracking app that helps you understand and improve your spending.
        </p>
        
        {!user ? (
          <div className="flex gap-4 justify-center">
            <Link to="/register" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
              Get Started
            </Link>
            <Link to="/login" className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700">
              Login
            </Link>
          </div>
        ) : (
          <Link to="/dashboard" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-block">
            Go to Dashboard
          </Link>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="p-6 border rounded-lg">
            <p className="text-2xl mb-2">📊</p>
            <h3 className="text-xl font-bold mb-2">Track Expenses</h3>
            <p className="text-gray-600">Add and manage all your expenses in one place.</p>
          </div>
          <div className="p-6 border rounded-lg">
            <p className="text-2xl mb-2">📈</p>
            <h3 className="text-xl font-bold mb-2">Visualize Data</h3>
            <p className="text-gray-600">View beautiful charts to analyze your spending.</p>
          </div>
          <div className="p-6 border rounded-lg">
            <p className="text-2xl mb-2">💡</p>
            <h3 className="text-xl font-bold mb-2">Smart Budgeting</h3>
            <p className="text-gray-600">Set budgets and keep your finances on track.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
