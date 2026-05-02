'use client';

import React, { useEffect, useMemo } from 'react';
import { 
  Typography, 
  Box, 
  CircularProgress,
  Alert,
  Paper,
  Divider
} from '@mui/material';
import Layout from '@/components/Layout';
import NotificationCard from '@/components/NotificationCard';
import { useNotifications } from '@/hooks/useNotifications';
import { sortNotificationsByPriority } from '@/utils/priority';
import { log } from '@/utils/logger';

export default function PriorityNotificationsPage() {
  const { 
    notifications, 
    loading, 
    error, 
    viewedIds, 
    loadNotifications, 
    markAsViewed 
  } = useNotifications();

  useEffect(() => {
    log('frontend', 'info', 'page', 'Priority Notifications page loaded');
    // Fetch a larger set to ensure we can pick top 10 priority items
    loadNotifications({ limit: 50 });
  }, [loadNotifications]);

  const priorityNotifications = useMemo(() => {
    return sortNotificationsByPriority(notifications).slice(0, 10);
  }, [notifications]);

  return (
    <Layout>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5">Priority Notifications</Typography>
        <Typography variant="body2" color="textSecondary">
          Top 10 important updates prioritized by category and date.
        </Typography>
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
        <Box>
          {priorityNotifications.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 10 }}>
              <Typography color="textSecondary">No notifications available to prioritize.</Typography>
            </Box>
          ) : (
            priorityNotifications.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                isViewed={viewedIds.includes(notification.id)}
                onMarkViewed={markAsViewed}
                showPriorityHighlight={true}
              />
            ))
          )}
        </Box>
      )}
    </Layout>
  );
}
