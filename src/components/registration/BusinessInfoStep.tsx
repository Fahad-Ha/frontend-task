import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { FormTextField, FormSelect } from '@/components/common';
import { BUSINESS_TYPES } from '@/types/business.types';

export function BusinessInfoStep() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h6" gutterBottom>
        Business Information
      </Typography>

      <FormTextField
        name="businessName"
        label="Business Name"
        placeholder="Enter business name"
        helperText="3-30 characters, letters, numbers, spaces, and hyphens only"
      />

      <FormSelect
        name="businessType"
        label="Business Type"
        options={BUSINESS_TYPES}
        helperText="Select the type of your business"
      />

      <FormTextField
        name="registrationNumber"
        label="Commercial Registration Number"
        placeholder="123456789012"
        helperText="Exactly 12 digits"
      />
    </Box>
  );
}
