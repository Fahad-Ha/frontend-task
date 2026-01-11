import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { FormTextField } from '@/components/common';

export function OwnerContactStep() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h6" gutterBottom>
        Owner & Contact Details
      </Typography>

      <FormTextField
        name="ownerName"
        label="Owner Full Name"
        placeholder="Enter full legal name"
        helperText="3-30 characters"
      />

      <FormTextField
        name="email"
        label="Email Address"
        type="email"
        placeholder="example@email.com"
        helperText="Enter a valid email address"
      />

      <FormTextField
        name="phone"
        label="Phone Number"
        placeholder="12345678"
        helperText="8-11 digits"
      />

      <FormTextField
        name="confirmPhone"
        label="Confirm Phone Number"
        placeholder="Re-enter phone number"
        helperText="Must match the phone number above"
      />
    </Box>
  );
}
