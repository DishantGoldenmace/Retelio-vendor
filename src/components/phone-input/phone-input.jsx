// Add this to your Field components (usually in src/components/hook-form/field.jsx)
import { useState, forwardRef, useEffect } from 'react';
import PhoneNumberInput from 'react-phone-number-input/input';
import 'react-phone-number-input/style.css';

import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

import { getCountryCode } from './utils';
import { CountryListPopover } from './list';
import { Controller, useFormContext } from 'react-hook-form';

export function FieldPhone({ name, helperText, phoneCode, setPhoneCode, ...other }) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <PhoneInput
          {...field}
          phoneCode={phoneCode}
          setPhoneCode={setPhoneCode}
          error={!!error}
          helperText={error ? error?.message : helperText}
          {...other}
        />
      )}
    />
  );
}

export const PhoneInput = forwardRef(
  ({
     value,
     onChange,
     placeholder,
     country: inputCountryCode,
     disableSelect,
     setPhoneCode,
     phoneCode,
     error,
     helperText,
     ...other
   }, ref) => {
    const defaultCountryCode = getCountryCode(value, inputCountryCode);
    const [selectedCountry, setSelectedCountry] = useState(defaultCountryCode);

    // Update selected country when value changes
    useEffect(() => {
      const newCountryCode = getCountryCode(value, inputCountryCode);
      if (newCountryCode !== selectedCountry) {
        setSelectedCountry(newCountryCode);
      }
    }, [value, inputCountryCode, selectedCountry]);

    // Handle country change and update phone code
    const handleCountryChange = (newCountry) => {
      setSelectedCountry(newCountry);
      // The setPhoneCode will be called from CountryListPopover
      // when user selects a country
    };

    return (
      <TextField
        ref={ref}
        fullWidth
        value={value || ''}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder ?? 'Enter phone number'}
        error={error}
        helperText={helperText}
        InputProps={{
          ...(disableSelect
            ? {
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography variant="body2" sx={{ mr: 1 }}>
                      +{phoneCode}
                    </Typography>
                  </InputAdornment>
                ),
              }
            : {
                startAdornment: (
                  <InputAdornment position="start" sx={{ ml: 0 }}>
                    <CountryListPopover
                      countryCode={selectedCountry}
                      onClickCountry={handleCountryChange}
                      setPhoneCode={setPhoneCode}
                    />
                    <Typography variant="body2" sx={{ mx: 1 }}>
                      +{phoneCode}
                    </Typography>
                  </InputAdornment>
                ),
              }),
        }}
        {...other}
      />
    );
  }
);

PhoneInput.displayName = 'PhoneInput';