'use client';

import React, { useEffect, useState } from 'react';
import { 
  Typography, 
  Box, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Pagination, 
  CircularProgress,
  Alert,
  Divider
} from '@mui/material';
import Layout from '@/components/Layout';
import NotificationCard from '@/components/NotificationCard';
import { useNotifications } from '@/hooks/useNotifications';
import { log } from '@/utils/logger';

export default function AllNotificationsPage() {
  const { 
    notifications, 
    loading, 
    error, 
    viewedIds, 
    loadNotifications, 
    markAsViewed 
  } = useNotifications();

  const [typeFilter, setTypeFilter] = useState('');
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    log('frontend', 'info', 'page', 'All Notifications page loaded');
    loadNotifications({ 
      page, 
      limit, 
      notification_type: typeFilter || undefined 
    });
  }, [page, typeFilter, loadNotifications]);

  const handleTypeChange = (event) => {
    setTypeFilter(event.target.value);
    setPage(1); // Reset to first page on filter change
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  return (
    <Layout>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
        <Typography variant="h5">All Notifications</Typography>
        
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel id="type-filter-label">Filter by Type</InputLabel>
          <Select
            labelId="type-filter-label"
            id="type-filter"
            value={typeFilter}
            label="Filter by Type"
            onChange={handleTypeChange}
          >
            <MenuItem value="">All Types</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 10 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {notifications.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 10 }}>
              <Typography color="textSecondary">No notifications found.</Typography>
            </Box>
          ) : (
            <Box>
              {notifications.map((notification) => (
                <NotificationCard
                  key={notification.id}
                  notification={notification}
                  isViewed={viewedIds.includes(notification.id)}
                  onMarkViewed={markAsViewed}
                />
              ))}
            </Box>
          )}

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination 
              count={5} // Assuming 5 pages for demo or handle based on API response if available
              page={page} 
              onChange={handlePageChange} 
              color="primary" 
            />
          </Box>
        </>
      )}
    </Layout>
  );
}
