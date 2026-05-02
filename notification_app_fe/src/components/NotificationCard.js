'use client';

import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Chip, 
  Badge,
  IconButton,
  Tooltip
} from '@mui/material';
import { 
  Circle as CircleIcon,
  CheckCircle as CheckCircleIcon,
  PriorityHigh as PriorityIcon
} from '@mui/icons-material';
import { format } from 'date-fns';
import { getTypeColor, getPriorityValue } from '../utils/priority';

const NotificationCard = ({ notification, isViewed, onMarkViewed, showPriorityHighlight }) => {
  const { 
    id, 
    notification_type, 
    type,
    message, 
    timestamp, 
    created_at 
  } = notification;

  const nType = notification_type || type || 'General';
  const nTime = timestamp || created_at;
  const color = getTypeColor(nType);
  const priority = getPriorityValue(nType);

  const handleClick = () => {
    if (!isViewed) {
      onMarkViewed(id);
    }
  };

  return (
    <Card 
      sx={{ 
        mb: 2, 
        cursor: 'pointer',
        transition: 'all 0.2s',
        borderLeft: `6px solid ${color}`,
        position: 'relative',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: 4
        },
        backgroundColor: isViewed ? 'rgba(0,0,0,0.02)' : '#fff',
        opacity: isViewed ? 0.8 : 1
      }}
      onClick={handleClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Chip 
                label={nType} 
                size="small" 
                sx={{ 
                  backgroundColor: color, 
                  color: '#fff',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  fontSize: '0.7rem'
                }} 
              />
              {!isViewed && (
                <Chip 
                  label="New" 
                  size="small" 
                  color="error"
                  variant="outlined"
                  sx={{ height: 20, fontSize: '0.65rem' }}
                />
              )}
              {showPriorityHighlight && priority >= 2 && (
                <Tooltip title="High Priority">
                  <PriorityIcon color="error" fontSize="small" />
                </Tooltip>
              )}
            </Box>
            <Typography variant="body1" sx={{ fontWeight: isViewed ? 400 : 600 }}>
              {message}
            </Typography>
            <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
              {nTime ? format(new Date(nTime), 'PPpp') : 'No timestamp'}
            </Typography>
          </Box>
          <Box>
            {isViewed ? (
              <CheckCircleIcon color="success" fontSize="small" />
            ) : (
              <CircleIcon color="primary" fontSize="small" />
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;
