import { useState } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Paper,
  Alert
} from '@mui/material';
import { Suspense, lazy } from 'react';
import { Inventory, Save } from '@mui/icons-material';

// Import shared components from micro-frontend
const SharedButton = lazy(() => import('sharedComponents/Button'));
const SharedTextField = lazy(() => import('sharedComponents/TextField'));
const SharedDropdown = lazy(() => import('sharedComponents/Dropdown'));

const InboundSamplePage = () => {
  // Inbound-specific form state
  const [formData, setFormData] = useState({
    receiptNumber: '',
    supplierName: '',
    warehouseLocation: '',
    itemsReceived: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Warehouse location options for inbound
  const warehouseLocationOptions = [
    { value: 'dock-a', label: 'Receiving Dock A' },
    { value: 'dock-b', label: 'Receiving Dock B' },
    { value: 'dock-c', label: 'Receiving Dock C' },
    { value: 'temp-storage', label: 'Temporary Storage Area' },
    { value: 'inspection', label: 'Quality Inspection Zone' }
  ];

  // Form handlers
  const handleFormChange = (field) => (event) => {
    const value = event.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[field]) {
      setFormErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.receiptNumber.trim()) {
      errors.receiptNumber = 'Receipt number is required';
    }
    
    if (!formData.supplierName.trim()) {
      errors.supplierName = 'Supplier name is required';
    }
    
    if (!formData.warehouseLocation) {
      errors.warehouseLocation = 'Warehouse location is required';
    }
    
    if (!formData.itemsReceived || isNaN(formData.itemsReceived) || parseInt(formData.itemsReceived) <= 0) {
      errors.itemsReceived = 'Items received must be a positive number';
    }
    
    return errors;
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setIsSubmitting(true);
    setSubmitMessage('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Inbound receipt submitted:', formData);
      
      setSubmitMessage('Inbound receipt processed successfully!');
      
      // Reset form
      setFormData({
        receiptNumber: '',
        supplierName: '',
        warehouseLocation: '',
        itemsReceived: ''
      });
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitMessage('Error processing receipt. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormReset = () => {
    setFormData({
      receiptNumber: '',
      supplierName: '',
      warehouseLocation: '',
      itemsReceived: ''
    });
    setFormErrors({});
    setSubmitMessage('');
  };

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', m: 0, p: 0 }}>
      {/* Header */}
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', backgroundColor: 'white' }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Inventory color="primary" />
          Inbound Receipt Processing
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Process incoming goods and materials using shared UI components
        </Typography>
      </Box>

      {/* Form Section */}
      <Box sx={{ p: 3, backgroundColor: 'grey.50' }}>
        <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
            Receipt Information
          </Typography>

          {submitMessage && (
            <Alert 
              severity={submitMessage.includes('Error') ? 'error' : 'success'} 
              sx={{ mb: 3 }}
            >
              {submitMessage}
            </Alert>
          )}

          <Box component="form" onSubmit={handleFormSubmit} noValidate>
            <Grid container spacing={3}>
              {/* Receipt Number */}
              <Grid item xs={12}>
                <Suspense fallback={<div>Loading TextField...</div>}>
                  <SharedTextField
                    label="Receipt Number"
                    placeholder="Enter receipt number (e.g., RCP-2026-001)"
                    value={formData.receiptNumber}
                    onChange={handleFormChange('receiptNumber')}
                    error={!!formErrors.receiptNumber}
                    helperText={formErrors.receiptNumber}
                    required
                    fullWidth
                  />
                </Suspense>
              </Grid>

              {/* Supplier Name */}
              <Grid item xs={12} md={6}>
                <Suspense fallback={<div>Loading TextField...</div>}>
                  <SharedTextField
                    label="Supplier Name"
                    placeholder="Enter supplier name"
                    value={formData.supplierName}
                    onChange={handleFormChange('supplierName')}
                    error={!!formErrors.supplierName}
                    helperText={formErrors.supplierName}
                    required
                    fullWidth
                  />
                </Suspense>
              </Grid>

              {/* Items Received */}
              <Grid item xs={12} md={6}>
                <Suspense fallback={<div>Loading TextField...</div>}>
                  <SharedTextField
                    label="Items Received"
                    placeholder="Enter number of items"
                    value={formData.itemsReceived}
                    onChange={handleFormChange('itemsReceived')}
                    error={!!formErrors.itemsReceived}
                    helperText={formErrors.itemsReceived}
                    required
                    fullWidth
                    type="number"
                  />
                </Suspense>
              </Grid>

              {/* Warehouse Location */}
              <Grid item xs={12}>
                <Suspense fallback={<div>Loading Dropdown...</div>}>
                  <SharedDropdown
                    label="Warehouse Location"
                    value={formData.warehouseLocation}
                    onChange={handleFormChange('warehouseLocation')}
                    options={warehouseLocationOptions}
                    error={!!formErrors.warehouseLocation}
                    helperText={formErrors.warehouseLocation}
                    required
                    fullWidth
                    placeholder="Select receiving location"
                  />
                </Suspense>
              </Grid>

              {/* Form Actions */}
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                  <Suspense fallback={<div>Loading Buttons...</div>}>
                    <SharedButton
                      variant="outlined"
                      onClick={handleFormReset}
                      disabled={isSubmitting}
                    >
                      Reset
                    </SharedButton>
                    <SharedButton
                      type="submit"
                      variant="contained"
                      color="primary"
                      loading={isSubmitting}
                      disabled={isSubmitting}
                      startIcon={<Save />}
                    >
                      {isSubmitting ? 'Processing Receipt...' : 'Process Receipt'}
                    </SharedButton>
                  </Suspense>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Paper>

      </Box>
    </Box>
  );
};

export default InboundSamplePage;