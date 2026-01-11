import { Controller, useFormContext } from 'react-hook-form';
import TextField, { type TextFieldProps } from '@mui/material/TextField';

interface FormTextFieldProps extends Omit<TextFieldProps, 'name'> {
  name: string;
}

export function FormTextField({ name, ...textFieldProps }: FormTextFieldProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...field}
          {...textFieldProps}
          error={!!error}
          helperText={error?.message || textFieldProps.helperText}
          fullWidth
        />
      )}
    />
  );
}
