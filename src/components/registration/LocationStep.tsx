import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { FormTextField, FormAutocomplete, ErrorAlert } from '@/components/common';
import { useCountries } from '@/hooks/useCountries';

export function LocationStep() {
  const { countries, isLoading, error, refetch } = useCountries();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h6" gutterBottom>
        Location Details
      </Typography>

      {error && <ErrorAlert message={error} onRetry={refetch} />}

      <FormAutocomplete
        name="country"
        label="Country"
        options={countries}
        loading={isLoading}
        helperText="Select a country from Africa or Americas"
      />

      <FormTextField
        name="city"
        label="City"
        placeholder="Enter city name"
        helperText="3-20 characters"
      />

      <FormTextField
        name="addressLine1"
        label="Address Line 1"
        placeholder="Enter street address"
        helperText="3-20 characters"
      />

      <FormTextField
        name="addressLine2"
        label="Address Line 2 (Optional)"
        placeholder="Apartment, suite, etc."
        helperText="Optional - if provided, 3-20 characters"
      />
    </Box>
  );
}
