import { useState } from 'react';
import { 
  Box, 
  Typography, 
  Grid, 
  Paper,
  Alert
} from '@mui/material';
import { Suspense, lazy } from 'react';
import { LocalShipping, Send } from '@mui/icons-material';

// Import shared components from micro-frontend
const SharedButton = lazy(() => import('sharedComponents/Button'));
const SharedTextField = lazy(() => import('sharedComponents/TextField'));
const SharedDropdown = lazy(() => import('sharedComponents/Dropdown'));

const OutboundSamplePage = () => {
  // Outbound-specific form state
  const [formData, setFormData] = useState({
    shipmentId: '',
    customerAddress: '',
    shippingMethod: '',
    trackingNumber: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Shipping method options for outbound
  const shippingMethodOptions = [
    { value: 'standard', label: 'Standard Shipping (5-7 days)' },
    { value: 'express', label: 'Express Shipping (2-3 days)' },
    { value: 'overnight', label: 'Overnight Delivery' },
    { value: 'same-day', label: 'Same Day Delivery' },
    { value: 'freight', label: 'Freight Shipping' }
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
    
    if (!formData.shipmentId.trim()) {
      errors.shipmentId = 'Shipment ID is required';
    }
    
    if (!formData.customerAddress.trim()) {
      errors.customerAddress = 'Customer address is required';
    }
    
    if (!formData.shippingMethod) {
      errors.shippingMethod = 'Shipping method is required';
    }
    
    if (!formData.trackingNumber.trim()) {
      errors.trackingNumber = 'Tracking number is required';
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
      
      console.log('Outbound shipment submitted:', formData);
      
      setSubmitMessage('Outbound shipment dispatched successfully!');
      
      // Reset form
      setFormData({
        shipmentId: '',
        customerAddress: '',
        shippingMethod: '',
        trackingNumber: ''
      });
      
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitMessage('Error dispatching shipment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormReset = () => {
    setFormData({
      shipmentId: '',
      customerAddress: '',
      shippingMethod: '',
      trackingNumber: ''
    });
    setFormErrors({});
    setSubmitMessage('');
  };

  return (
    <Box sx={{ width: '100%', minHeight: '100vh', m: 0, p: 0 }}>
      {/* Header */}
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', backgroundColor: 'white' }}>
        <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}>
          <LocalShipping color="primary" />
          Outbound Shipment Dispatch
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Dispatch outbound shipments to customers using shared UI components
        </Typography>
      </Box>

      {/* Form Section */}
      <Box sx={{ p: 3, backgroundColor: 'grey.50' }}>
        <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
            Shipment Details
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
              {/* Shipment ID */}
              <Grid item xs={12}>
                <Suspense fallback={<div>Loading TextField...</div>}>
                  <SharedTextField
                    label="Shipment ID"
                    placeholder="Enter shipment ID (e.g., SHP-2026-001)"
                    value={formData.shipmentId}
                    onChange={handleFormChange('shipmentId')}
                    error={!!formErrors.shipmentId}
                    helperText={formErrors.shipmentId}
                    required
                    fullWidth
                  />
                </Suspense>
              </Grid>

              {/* Customer Address */}
              <Grid item xs={12}>
                <Suspense fallback={<div>Loading TextField...</div>}>
                  <SharedTextField
                    label="Customer Address"
                    placeholder="Enter full delivery address"
                    value={formData.customerAddress}
                    onChange={handleFormChange('customerAddress')}
                    error={!!formErrors.customerAddress}
                    helperText={formErrors.customerAddress}
                    required
                    fullWidth
                    multiline
                    rows={2}
                  />
                </Suspense>
              </Grid>

              {/* Shipping Method */}
              <Grid item xs={12} md={6}>
                <Suspense fallback={<div>Loading Dropdown...</div>}>
                  <SharedDropdown
                    label="Shipping Method"
                    value={formData.shippingMethod}
                    onChange={handleFormChange('shippingMethod')}
                    options={shippingMethodOptions}
                    error={!!formErrors.shippingMethod}
                    helperText={formErrors.shippingMethod}
                    required
                    fullWidth
                    placeholder="Select shipping method"
                  />
                </Suspense>
              </Grid>

              {/* Tracking Number */}
              <Grid item xs={12} md={6}>
                <Suspense fallback={<div>Loading TextField...</div>}>
                  <SharedTextField
                    label="Tracking Number"
                    placeholder="Enter tracking number"
                    value={formData.trackingNumber}
                    onChange={handleFormChange('trackingNumber')}
                    error={!!formErrors.trackingNumber}
                    helperText={formErrors.trackingNumber}
                    required
                    fullWidth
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
                      startIcon={<Send />}
                    >
                      {isSubmitting ? 'Dispatching Shipment...' : 'Dispatch Shipment'}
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

export default OutboundSamplePage;