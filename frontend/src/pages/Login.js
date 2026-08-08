import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../api/axios';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Container,
  Alert,
  CircularProgress,
  InputAdornment,
  Link,
  Stack,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import {
  LockOutlined as LockIcon,
  PersonOutline as PersonIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon
} from '@mui/icons-material';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', data);
      dispatch(setCredentials({ token: res.data.token, roles: res.data.roles, username: data.username }));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #F9FAFB 0%, #E0E7FF 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Decorative Circles */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79, 70, 229, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -50,
          left: -50,
          width: 250,
          height: 250,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />

      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Card
          sx={{
            borderRadius: 2,
            border: '1px solid #E5E7EB',
            boxShadow: '0 10px 40px rgba(79, 70, 229, 0.08)',
            overflow: 'hidden'
          }}
        >
          {/* Header */}
          <Box
            sx={{
              background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
              p: 4,
              textAlign: 'center',
              color: '#FFFFFF'
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                background: 'rgba(255, 255, 255, 0.15)',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                mb: 2.5,
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              <LockIcon sx={{ fontSize: 32 }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
              Welcome Back
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9, fontSize: '0.95rem' }}>
              Employee Management System
            </Typography>
          </Box>

          {/* Form */}
          <CardContent sx={{ p: 4 }}>
            {error && (
              <Alert
                severity="error"
                sx={{
                  mb: 3,
                  borderRadius: 1,
                  backgroundColor: '#FEE2E2',
                  color: '#7F1D1D',
                  border: '1px solid #FEE2E2',
                  '& .MuiAlert-icon': { color: '#EF4444' }
                }}
              >
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={2.5}>
                {/* Username */}
                <TextField
                  fullWidth
                  label="Username"
                  placeholder="Enter your username"
                  {...register('username', { required: 'Username is required' })}
                  error={!!errors.username}
                  helperText={errors.username?.message}
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon sx={{ color: '#9CA3AF', fontSize: '1.25rem' }} />
                      </InputAdornment>
                    )
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#F9FAFB'
                    }
                  }}
                />

                {/* Password */}
                <TextField
                  fullWidth
                  label="Password"
                  placeholder="Enter your password"
                  type={showPassword ? 'text' : 'password'}
                  {...register('password', { required: 'Password is required' })}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  variant="outlined"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon sx={{ color: '#9CA3AF', fontSize: '1.25rem' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <Button
                          onClick={() => setShowPassword(!showPassword)}
                          variant="text"
                          sx={{ minWidth: 'auto', p: 0.5, color: '#6B7280' }}
                        >
                          {showPassword ? (
                            <VisibilityOffIcon sx={{ fontSize: '1.25rem' }} />
                          ) : (
                            <VisibilityIcon sx={{ fontSize: '1.25rem' }} />
                          )}
                        </Button>
                      </InputAdornment>
                    )
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#F9FAFB'
                    }
                  }}
                />

                {/* Remember Me */}
                <FormControlLabel
                  control={
                    <Checkbox
                      defaultChecked
                      sx={{
                        '&.Mui-checked': {
                          color: '#4F46E5'
                        }
                      }}
                    />
                  }
                  label={
                    <Typography variant="body2" sx={{ color: '#6B7280', fontWeight: 500 }}>
                      Remember me
                    </Typography>
                  }
                />

                {/* Sign In Button */}
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  type="submit"
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    fontWeight: 700,
                    fontSize: '1rem',
                    background: 'linear-gradient(135deg, #4F46E5 0%, #4338CA 100%)',
                    textTransform: 'none',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #4338CA 0%, #3730A3 100%)',
                      boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)'
                    },
                    '&:disabled': {
                      background: '#D1D5DB',
                      color: '#9CA3AF'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  {loading ? (
                    <CircularProgress size={24} sx={{ color: '#fff' }} />
                  ) : (
                    'Sign In'
                  )}
                </Button>

                {/* Forgot Password Link */}
                <Box sx={{ textAlign: 'center' }}>
                  <Link
                    href="#"
                    sx={{
                      color: '#4F46E5',
                      textDecoration: 'none',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      '&:hover': {
                        textDecoration: 'underline',
                        color: '#3730A3'
                      }
                    }}
                  >
                    Forgot password?
                  </Link>
                </Box>
              </Stack>
            </form>

            {/* Demo Credentials */}
            <Box
              sx={{
                background: '#E0E7FF',
                border: '1px solid #C7D2FE',
                p: 3,
                borderRadius: 1.5,
                mt: 4
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: '#3730A3',
                  display: 'block',
                  mb: 2,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}
              >
                📝 Demo Credentials
              </Typography>
              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="caption" sx={{ color: '#4F46E5', fontWeight: 600 }}>
                    Username:
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#111827', fontWeight: 700 }}>
                    admin
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="caption" sx={{ color: '#4F46E5', fontWeight: 600 }}>
                    Password:
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#111827', fontWeight: 700 }}>
                    pass123
                  </Typography>
                </Box>
              </Stack>
            </Box>

            {/* Footer */}
            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="caption" sx={{ color: '#6B7280' }}>
                © 2026 Employee Management System. All rights reserved.
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Login;
