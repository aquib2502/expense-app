"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { expenseApi } from "../services/expenseApi";

export function useExpenses(filters = {}) {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const debounceRef = useRef(null);

  const fetchExpenses = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    try {
      const res = await expenseApi.getAll(params);
      setExpenses(res.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.category) params.category = filters.category;
      if (filters.startDate) params.startDate = filters.startDate;
      if (filters.endDate) params.endDate = filters.endDate;
      if (filters.sort) params.sort = filters.sort;
      fetchExpenses(params);
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [filters.search, filters.category, filters.startDate, filters.endDate, filters.sort]);

  const createExpense = async (data) => {
    const res = await expenseApi.create(data);
    setExpenses((prev) => [res.data.data, ...prev]);
    return res.data.data;
  };

  const updateExpense = async (id, data) => {
    const res = await expenseApi.update(id, data);
    setExpenses((prev) => prev.map((e) => (e._id === id ? res.data.data : e)));
    return res.data.data;
  };

  const deleteExpense = async (id) => {
    await expenseApi.remove(id);
    setExpenses((prev) => prev.filter((e) => e._id !== id));
  };

  return { expenses, loading, error, createExpense, updateExpense, deleteExpense, refetch: fetchExpenses };
}

export function useDashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await expenseApi.getSummary();
      setSummary(res.data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchSummary(); }, [fetchSummary]);

  return { summary, loading, error, refetch: fetchSummary };
}
