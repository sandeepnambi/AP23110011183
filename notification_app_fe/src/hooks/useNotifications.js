'use client';

import { useState, useEffect, useCallback } from 'react';
import { fetchNotifications } from '../services/api';
import { log } from '../utils/logger';

const VIEWED_STORAGE_KEY = 'campus_notifications_viewed';

export const useNotifications = (initialParams = {}) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewedIds, setViewedIds] = useState([]);

  // Load viewed status from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(VIEWED_STORAGE_KEY);
    if (saved) {
      try {
        setViewedIds(JSON.parse(saved));
      } catch (e) {
        console.error('Error parsing viewed status', e);
      }
    }
  }, []);

  const loadNotifications = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchNotifications(params);
      const list = Array.isArray(data) ? data : data.notifications || [];
      setNotifications(list);
      log('frontend', 'info', 'hook', 'Notifications loaded successfully');
    } catch (err) {
      console.warn('API Fetch failed, using mock data for demonstration:', err);
      // Fallback mock data for demonstration if API is unreachable
      const mockData = [
        { id: 1, notification_type: 'Placement', message: 'New placement drive by Google on May 15th.', timestamp: new Date().toISOString() },
        { id: 2, notification_type: 'Result', message: 'Semester 4 results have been declared.', timestamp: new Date(Date.now() - 86400000).toISOString() },
        { id: 3, notification_type: 'Event', message: 'Annual Sports Day scheduled for next Friday.', timestamp: new Date(Date.now() - 172800000).toISOString() },
        { id: 4, notification_type: 'Placement', message: 'Microsoft interview shortlist is out.', timestamp: new Date(Date.now() - 3600000).toISOString() },
        { id: 5, notification_type: 'Result', message: 'Supplementary exam results for Math II available.', timestamp: new Date(Date.now() - 432000000).toISOString() },
        { id: 6, notification_type: 'Event', message: 'Guest lecture on AI/ML in the main auditorium.', timestamp: new Date().toISOString() },
      ];
      
      // Filter mock data based on params if needed
      const filteredMock = params.notification_type 
        ? mockData.filter(n => n.notification_type === params.notification_type)
        : mockData;
        
      setNotifications(filteredMock);
      if (err.response?.status === 401) {
        setError('Unauthorized: Please check your API Token in the settings (top right key icon).');
      } else {
        setError('API is currently unreachable. Showing sample data for demonstration.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const markAsViewed = useCallback((id) => {
    setViewedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem(VIEWED_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return {
    notifications,
    loading,
    error,
    viewedIds,
    loadNotifications,
    markAsViewed,
  };
};
