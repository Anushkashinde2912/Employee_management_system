import React from 'react';
import { Card, Typography, Box, IconButton } from '@mui/material';
import { TrendingUp as TrendingUpIcon } from '@mui/icons-material';

export function StatCard({ title, value, icon: Icon, color = 'primary', trend = null, description = '' }) {
  return (
    <Card
      sx={{
        p: 3,
        borderRadius: 2,
        background: '#FFFFFF',
        border: '1px solid #E5E7EB',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.08)',
          transform: 'translateY(-4px)',
          borderColor: '#D1D5DB'
        },
        cursor: 'default'
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Typography variant="body2" sx={{ color: '#6B7280', mb: 1, fontWeight: 500 }}>
            {title}
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: '#111827' }}>
            {value}
          </Typography>
          {description && (
            <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
              {description}
            </Typography>
          )}
          {trend && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
              <TrendingUpIcon sx={{ fontSize: '1rem', color: '#10B981' }} />
              <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 600 }}>
                {trend}
              </Typography>
            </Box>
          )}
        </Box>
        <Box
          sx={{
            p: 2,
            borderRadius: 1.5,
            background: `${
              color === 'primary'
                ? '#E0E7FF'
                : color === 'success'
                ? '#ECFDF5'
                : color === 'warning'
                ? '#FEF3C7'
                : color === 'error'
                ? '#FEE2E2'
                : '#EFF6FF'
            }`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Icon
            sx={{
              fontSize: '2rem',
              color:
                color === 'primary'
                  ? '#4F46E5'
                  : color === 'success'
                  ? '#10B981'
                  : color === 'warning'
                  ? '#F59E0B'
                  : color === 'error'
                  ? '#EF4444'
                  : '#3B82F6'
            }}
          />
        </Box>
      </Box>
    </Card>
  );
}

export function EmptyState({ icon: Icon, title, description, action = null }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        px: 3,
        backgroundColor: '#FFFFFF',
        borderRadius: 2,
        border: '1px solid #E5E7EB',
        textAlign: 'center'
      }}
    >
      <Box
        sx={{
          p: 3,
          borderRadius: 2,
          background: '#F9FAFB',
          mb: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <Icon sx={{ fontSize: '3rem', color: '#D1D5DB' }} />
      </Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#111827' }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: '#6B7280', mb: 2, maxWidth: 400 }}>
        {description}
      </Typography>
      {action && action}
    </Box>
  );
}

export function LoadingState() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', py: 8 }}>
      <Box
        sx={{
          display: 'inline-flex',
          position: 'relative',
          width: 60,
          height: 60
        }}
      >
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              border: '3px solid #E5E7EB',
              opacity: 1 - i * 0.3,
              borderRadius: '50%',
              animation: `ripple 1s cubic-bezier(0, 0.2, 0.8, 1) infinite`,
              borderColor: '#4F46E5 transparent #4F46E5 transparent',
              width: '100%',
              height: '100%',
              '@keyframes ripple': {
                '0%': {
                  transform: 'scale(0.8)',
                  opacity: 1
                },
                '100%': {
                  transform: 'scale(2.4)',
                  opacity: 0
                }
              },
              animationDelay: `${-i * 0.3}s`
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

export function SectionCard({ title, children, action = null, noPadding = false }) {
  return (
    <Card
      sx={{
        borderRadius: 2,
        border: '1px solid #E5E7EB',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden'
      }}
    >
      {title && (
        <Box
          sx={{
            p: 3,
            borderBottom: '1px solid #E5E7EB',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography variant="h5" sx={{ fontWeight: 700, color: '#111827' }}>
            {title}
          </Typography>
          {action}
        </Box>
      )}
      <Box sx={{ p: noPadding ? 0 : 3 }}>
        {children}
      </Box>
    </Card>
  );
}

export function Badge({ label, color = 'primary', variant = 'filled' }) {
  const colors = {
    primary: { bg: '#E0E7FF', text: '#3730A3' },
    success: { bg: '#ECFDF5', text: '#065F46' },
    warning: { bg: '#FEF3C7', text: '#92400E' },
    error: { bg: '#FEE2E2', text: '#7F1D1D' },
    info: { bg: '#EFF6FF', text: '#0C4A6E' }
  };

  const style = colors[color] || colors.primary;

  return (
    <Box
      sx={{
        display: 'inline-block',
        px: 2,
        py: 0.5,
        borderRadius: 1,
        backgroundColor: style.bg,
        color: style.text,
        fontSize: '0.75rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}
    >
      {label}
    </Box>
  );
}
