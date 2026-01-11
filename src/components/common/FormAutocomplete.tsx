import { Controller, useFormContext } from 'react-hook-form';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import CircularProgress from '@mui/material/CircularProgress';
import type { Country } from '@/types/business.types';

interface FormAutocompleteProps {
  name: string;
  label: string;
  options: Country[];
  loading?: boolean;
  helperText?: string;
}

export function FormAutocomplete({
  name,
  label,
  options,
  loading = false,
  helperText,
}: FormAutocompleteProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value, ref }, fieldState: { error } }) => (
        <Autocomplete
          options={options}
          value={value}
          onChange={(_, newValue) => onChange(newValue)}
          getOptionLabel={(option) => option.name}
          isOptionEqualToValue={(option, val) => option.code === val.code}
          loading={loading}
          renderInput={(params) => (
            <TextField
              {...params}
              inputRef={ref}
              label={label}
              error={!!error}
              helperText={error?.message || helperText}
              slotProps={{
                input: {
                  ...params.InputProps,
                  endAdornment: (
                    <>
                      {loading ? <CircularProgress color="inherit" size={20} /> : null}
                      {params.InputProps.endAdornment}
                    </>
                  ),
                },
              }}
            />
          )}
        />
      )}
    />
  );
}
