import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';

const Dropdown = ({ 
  label, 
  value, 
  onChange, 
  options = [],
  error = false,
  helperText = '',
  disabled = false,
  required = false,
  size = 'medium',
  variant = 'outlined',
  fullWidth = true,
  placeholder = '',
  sx,
  ...props 
}) => {
  return (
    <FormControl 
      fullWidth={fullWidth} 
      error={error}
      disabled={disabled}
      required={required}
      size={size}
      variant={variant}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
        },
        '& .MuiInputLabel-root': {
          fontWeight: 500,
        },
        ...sx
      }}
      {...props}
    >
      <InputLabel>{label}</InputLabel>
      <Select 
        value={value} 
        onChange={onChange} 
        label={label}
        displayEmpty={!!placeholder}
      >
        {placeholder && (
          <MenuItem value="" disabled>
            <em>{placeholder}</em>
          </MenuItem>
        )}
        {options.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default Dropdown;