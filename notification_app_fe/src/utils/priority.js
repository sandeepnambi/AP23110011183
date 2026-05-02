/**
 * Priority Logic:
 * 1. Notification Type: Placement > Result > Event
 * 2. Timestamp: Newer notifications have higher priority
 */

export const getPriorityValue = (type) => {
  switch (type?.toLowerCase()) {
    case 'placement':
      return 3;
    case 'result':
      return 2;
    case 'event':
      return 1;
    default:
      return 0;
  }
};

export const sortNotificationsByPriority = (notifications) => {
  return [...notifications].sort((a, b) => {
    const priorityA = getPriorityValue(a.notification_type || a.type);
    const priorityB = getPriorityValue(b.notification_type || b.type);

    if (priorityA !== priorityB) {
      return priorityB - priorityA;
    }

    // Secondary sort by timestamp (newest first)
    const dateA = new Date(a.timestamp || a.created_at || 0).getTime();
    const dateB = new Date(b.timestamp || b.created_at || 0).getTime();
    return dateB - dateA;
  });
};

export const getTypeColor = (type) => {
  switch (type?.toLowerCase()) {
    case 'placement':
      return '#2e7d32'; // Green
    case 'result':
      return '#0288d1'; // Blue
    case 'event':
      return '#ed6c02'; // Orange
    default:
      return '#757575'; // Grey
  }
};
