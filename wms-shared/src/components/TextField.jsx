import { TextField as MuiTextField } from '@mui/material';

const TextField = ({ 
  label, 
  placeholder, 
  value, 
  onChange, 
  error = false,
  helperText = '',
  variant = 'outlined',
  size = 'medium',
  fullWidth = false,
  disabled = false,
  required = false,
  type = 'text',
  multiline = false,
  rows = 1,
  InputProps,
  sx,
  ...props 
}) => {
  return (
    <MuiTextField
      label={label}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      error={error}
      helperText={helperText}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled}
      required={required}
      type={type}
      multiline={multiline}
      rows={multiline ? rows : undefined}
      InputProps={InputProps}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'primary.main',
          },
        },
        '& .MuiInputLabel-root': {
          fontWeight: 500,
        },
        ...sx
      }}
      {...props}
    />
  );
};

export default TextField;