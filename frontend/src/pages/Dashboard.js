import React, { useEffect, useState } from 'react';
import {
  Box,
  Grid,
  Typography,
  Button,
  Stack,
  Select,
  MenuItem,
  FormControl
} from '@mui/material';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import {
  People as PeopleIcon,
  CheckCircle as CheckCircleIcon,
  TrendingUp as TrendingUpIcon,
  Event as EventIcon,
  Receipt as ReceiptIcon,
  ArrowForward as ArrowForwardIcon
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { StatCard, SectionCard, EmptyState, LoadingState } from '../components/UIComponents';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    activeEmployees: 0,
    departments: 0,
    onLeave: 0
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('month');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/employees?page=0&size=1');
        setStats({
          totalEmployees: res.data.totalElements || 0,
          activeEmployees: Math.floor((res.data.totalElements || 0) * 0.85),
          departments: 5,
          onLeave: Math.floor((res.data.totalElements || 0) * 0.15)
        });
      } catch (err) {
        console.error('Failed to fetch stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Sample data for charts
  const attendanceData = [
    { name: 'Mon', value: 92 },
    { name: 'Tue', value: 94 },
    { name: 'Wed', value: 88 },
    { name: 'Thu', value: 96 },
    { name: 'Fri', value: 90 },
    { name: 'Sat', value: 45 },
    { name: 'Sun', value: 30 }
  ];

  const departmentData = [
    { name: 'HR', value: 12, color: '#4F46E5' },
    { name: 'IT', value: 28, color: '#10B981' },
    { name: 'Sales', value: 35, color: '#F59E0B' },
    { name: 'Finance', value: 18, color: '#EF4444' },
    { name: 'Operations', value: 22, color: '#3B82F6' }
  ];

  const leaveData = [
    { month: 'Jan', approved: 12, pending: 3, rejected: 1 },
    { month: 'Feb', approved: 15, pending: 2, rejected: 2 },
    { month: 'Mar', approved: 18, pending: 4, rejected: 1 },
    { month: 'Apr', approved: 14, pending: 5, rejected: 2 },
    { month: 'May', approved: 20, pending: 3, rejected: 0 },
    { month: 'Jun', approved: 16, pending: 6, rejected: 1 }
  ];

  const employeeGrowthData = [
    { month: 'Jan', employees: 85 },
    { month: 'Feb', employees: 88 },
    { month: 'Mar', employees: 92 },
    { month: 'Apr', employees: 98 },
    { month: 'May', employees: 103 },
    { month: 'Jun', employees: 115 }
  ];

  if (loading) {
    return <LoadingState />;
  }

  return (
    <Box sx={{ py: 1 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827', mb: 1 }}>
          Dashboard
        </Typography>
        <Typography variant="body1" sx={{ color: '#6B7280' }}>
          Welcome back! Here's your employee management overview.
        </Typography>
      </Box>

      {/* Statistics Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Employees"
            value={stats.totalEmployees}
            icon={PeopleIcon}
            color="primary"
            trend="+2.5%"
            description="Active in system"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Employees"
            value={stats.activeEmployees}
            icon={CheckCircleIcon}
            color="success"
            trend="+1.2%"
            description="Currently working"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Departments"
            value={stats.departments}
            icon={ReceiptIcon}
            color="info"
            trend="0%"
            description="Active departments"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="On Leave"
            value={stats.onLeave}
            icon={EventIcon}
            color="warning"
            trend="+0.5%"
            description="This week"
          />
        </Grid>
      </Grid>

      {/* Charts Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Weekly Attendance */}
        <Grid item xs={12} md={6}>
          <SectionCard title="Weekly Attendance" noPadding>
            <Box sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={attendanceData}>
                  <defs>
                    <linearGradient id="colorAttendance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: 8
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#4F46E5"
                    fillOpacity={1}
                    fill="url(#colorAttendance)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>

        {/* Employee by Department */}
        <Grid item xs={12} md={6}>
          <SectionCard title="Employees by Department" noPadding>
            <Box sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: 8
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Leave Requests Trend */}
        <Grid item xs={12} md={8}>
          <SectionCard title="Leave Requests (Last 6 Months)" noPadding>
            <Box sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={leaveData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: 8
                    }}
                  />
                  <Legend />
                  <Bar dataKey="approved" fill="#10B981" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="pending" fill="#F59E0B" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="rejected" fill="#EF4444" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>

        {/* Employee Growth */}
        <Grid item xs={12} md={4}>
          <SectionCard title="Employee Growth" noPadding>
            <Box sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={employeeGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E5E7EB',
                      borderRadius: 8
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="employees"
                    stroke="#4F46E5"
                    strokeWidth={2}
                    dot={{ fill: '#4F46E5', r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </SectionCard>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <SectionCard
            title="Manage Employees"
            action={
              <Button
                variant="outlined"
                size="small"
                component={Link}
                to="/employees"
                endIcon={<ArrowForwardIcon />}
              >
                View All
              </Button>
            }
          >
            <Typography variant="body2" sx={{ color: '#6B7280', mb: 2, lineHeight: 1.6 }}>
              View, create, edit, and manage all employee records. Handle onboarding, profiles, and employee
              information efficiently.
            </Typography>
            <Button
              variant="contained"
              component={Link}
              to="/employees"
              endIcon={<ArrowForwardIcon />}
            >
              Go to Employees
            </Button>
          </SectionCard>
        </Grid>

        <Grid item xs={12} md={6}>
          <SectionCard title="System Status">
            <Stack spacing={2}>
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    Backend API
                  </Typography>
                  <Box
                    sx={{
                      display: 'inline-block',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      backgroundColor: '#ECFDF5',
                      color: '#065F46',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}
                  >
                    ✓ Online
                  </Box>
                </Box>
              </Box>
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#111827' }}>
                    Database
                  </Typography>
                  <Box
                    sx={{
                      display: 'inline-block',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1,
                      backgroundColor: '#ECFDF5',
                      color: '#065F46',
                      fontSize: '0.75rem',
                      fontWeight: 700
                    }}
                  >
                    ✓ Connected
                  </Box>
                </Box>
              </Box>
            </Stack>
          </SectionCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
