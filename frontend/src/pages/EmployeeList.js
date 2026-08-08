import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Grid,
  InputAdornment,
  IconButton,
  Tooltip,
  Avatar,
  Stack,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TablePagination
} from '@mui/material';
import { useForm } from 'react-hook-form';
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  Add as AddIcon,
  Search as SearchIcon,
  Close as CloseIcon,
  Visibility as ViewIcon
} from '@mui/icons-material';
import { SectionCard, EmptyState, LoadingState, Badge } from '../components/UIComponents';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

  const fetchEmployees = async (currentPage = 0) => {
    setLoading(true);
    try {
      const res = await api.get(`/employees?page=${currentPage}&size=${rowsPerPage}&search=${search}`);
      setEmployees(res.data.content || []);
      setTotalElements(res.data.totalElements || 0);
    } catch (err) {
      console.error('Failed to fetch employees', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees(0);
    setPage(0);
  }, [search, rowsPerPage]);

  const onSubmit = async (data) => {
    try {
      if (editingId) {
        await api.put(`/employees/${editingId}`, data);
      } else {
        await api.post('/employees', data);
      }
      setOpenDialog(false);
      reset();
      setEditingId(null);
      fetchEmployees(page);
    } catch (err) {
      console.error('Failed to save employee', err);
      alert('Failed to save employee');
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/employees/${deleteId}`);
      setOpenDeleteDialog(false);
      setDeleteId(null);
      fetchEmployees(page);
    } catch (err) {
      console.error('Failed to delete employee', err);
      alert('Failed to delete employee');
    }
  };

  const handleEdit = (emp) => {
    setEditingId(emp.id);
    Object.keys(emp).forEach(key => {
      if (key !== 'id') setValue(key, emp[key]);
    });
    setOpenDialog(true);
  };

  const handleAddNew = () => {
    setEditingId(null);
    reset();
    setOpenDialog(true);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
    fetchEmployees(newPage);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'success';
      case 'inactive': return 'error';
      case 'on leave': return 'warning';
      default: return 'info';
    }
  };

  const getAvatarInitials = (firstName, lastName) => {
    return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase();
  };

  const avatarColors = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#3B82F6'];
  const getAvatarColor = (id) => avatarColors[(id || 1) % avatarColors.length];

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
              Employees
            </Typography>
            <Typography variant="body2" sx={{ color: '#6B7280' }}>
              Manage and organize employee records
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddNew}
            sx={{
              background: 'linear-gradient(135deg, #4F46E5 0%, #4338CA 100%)',
              textTransform: 'none',
              fontWeight: 600,
              px: 3
            }}
          >
            Add Employee
          </Button>
        </Box>

        {/* Filters */}
        <SectionCard noPadding>
          <Box sx={{ p: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'flex-end' }}>
            <TextField
              placeholder="Search employees..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              variant="outlined"
              size="small"
              sx={{ flex: 1, minWidth: 250 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: '#9CA3AF' }} />
                  </InputAdornment>
                ),
                endAdornment: search && (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={() => setSearch('')}>
                      <CloseIcon sx={{ fontSize: '1rem' }} />
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <FormControl variant="outlined" size="small" sx={{ minWidth: 150 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                label="Status"
              >
                <MenuItem value="">All Statuses</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
                <MenuItem value="On Leave">On Leave</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </SectionCard>
      </Box>

      {/* Table */}
      {loading ? (
        <LoadingState />
      ) : employees.length === 0 ? (
        <EmptyState
          icon={AddIcon}
          title="No Employees Found"
          description="Get started by adding your first employee to the system."
          action={
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddNew}
            >
              Add First Employee
            </Button>
          }
        />
      ) : (
        <SectionCard noPadding>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: '#F9FAFB' }}>
                  <TableCell sx={{ fontWeight: 700, color: '#111827', py: 2 }}>Employee</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#111827', py: 2 }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#111827', py: 2 }}>Phone</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#111827', py: 2 }}>Designation</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: '#111827', py: 2 }}>Status</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700, color: '#111827', py: 2 }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((emp) => (
                  <TableRow
                    key={emp.id}
                    sx={{
                      borderBottom: '1px solid #E5E7EB',
                      '&:hover': { backgroundColor: '#F9FAFB' },
                      transition: 'background-color 0.2s ease'
                    }}
                  >
                    <TableCell sx={{ py: 2.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar
                          sx={{
                            width: 40,
                            height: 40,
                            background: getAvatarColor(emp.id),
                            fontSize: '0.875rem',
                            fontWeight: 700,
                            color: '#FFFFFF'
                          }}
                        >
                          {getAvatarInitials(emp.firstName, emp.lastName)}
                        </Avatar>
                        <Box>
                          <Typography
                            variant="body2"
                            sx={{ fontWeight: 600, color: '#111827' }}
                          >
                            {emp.firstName} {emp.lastName}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                            ID: {emp.id}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ py: 2.5, color: '#6B7280' }}>{emp.email || '—'}</TableCell>
                    <TableCell sx={{ py: 2.5, color: '#6B7280' }}>{emp.phone || '—'}</TableCell>
                    <TableCell sx={{ py: 2.5 }}>
                      <Badge label={emp.designation || 'Not Set'} color="primary" />
                    </TableCell>
                    <TableCell sx={{ py: 2.5 }}>
                      <Badge label="Active" color="success" />
                    </TableCell>
                    <TableCell align="center" sx={{ py: 2.5 }}>
                      <Stack direction="row" spacing={0.5} justifyContent="center">
                        <Tooltip title="View">
                          <IconButton
                            size="small"
                            sx={{
                              color: '#3B82F6',
                              '&:hover': { backgroundColor: '#EFF6FF' }
                            }}
                          >
                            <ViewIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton
                            size="small"
                            onClick={() => handleEdit(emp)}
                            sx={{
                              color: '#4F46E5',
                              '&:hover': { backgroundColor: '#E0E7FF' }
                            }}
                          >
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            size="small"
                            onClick={() => {
                              setDeleteId(emp.id);
                              setOpenDeleteDialog(true);
                            }}
                            sx={{
                              color: '#EF4444',
                              '&:hover': { backgroundColor: '#FEE2E2' }
                            }}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={totalElements}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            sx={{
              borderTop: '1px solid #E5E7EB',
              '& .MuiTablePagination-root': {
                backgroundColor: '#F9FAFB'
              }
            }}
          />
        </SectionCard>
      )}

      {/* Add/Edit Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2, border: '1px solid #E5E7EB' }
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            color: '#111827',
            pb: 2,
            borderBottom: '1px solid #E5E7EB'
          }}
        >
          {editingId ? '✎ Edit Employee' : '+ Add New Employee'}
        </DialogTitle>
        <DialogContent sx={{ pt: 3 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First Name"
                  placeholder="John"
                  {...register('firstName', { required: 'First name is required' })}
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name"
                  placeholder="Doe"
                  {...register('lastName')}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  placeholder="john@example.com"
                  {...register('email', { required: 'Email is required' })}
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Phone"
                  placeholder="+1 (555) 000-0000"
                  {...register('phone')}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Designation"
                  placeholder="Software Engineer"
                  {...register('designation')}
                  variant="outlined"
                />
              </Grid>
            </Grid>
          </form>
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: '1px solid #E5E7EB' }}>
          <Button
            onClick={() => setOpenDialog(false)}
            sx={{ color: '#6B7280', textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit(onSubmit)}
            sx={{
              background: 'linear-gradient(135deg, #4F46E5 0%, #4338CA 100%)',
              textTransform: 'none',
              fontWeight: 600
            }}
          >
            {editingId ? 'Update' : 'Create'} Employee
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        PaperProps={{
          sx: { borderRadius: 2, border: '1px solid #E5E7EB' }
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, color: '#111827' }}>
          Confirm Delete
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Typography sx={{ color: '#6B7280' }}>
            Are you sure you want to delete this employee? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={() => setOpenDeleteDialog(false)}
            sx={{ color: '#6B7280', textTransform: 'none' }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleDelete}
            sx={{
              background: '#EF4444',
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': { background: '#DC2626' }
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EmployeeList;
