import React, { useState, useEffect } from 'react';
import { FiEye, FiEyeOff } from 'react-icons/fi';

import {
  Box,
  Link,
  Stack,
  Button,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
} from '@mui/material';

import { useRouter } from 'src/routes/hooks';
import useVerifyEmailOtpMutation from './http/useVerifyEmailOtpMutation';
import { useAppSelector } from 'src/store/reduxHook';
import useResendOtpMutation from './http/useResendOtpMutation';

const JwtForgotVerifyView = () => {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [cooldown, setCooldown] = useState(0); // cooldown in seconds

  const router = useRouter();
  const token = useAppSelector((state) => state.user.temproryToken);

  const { mutateAsync: mutation, isPending } = useVerifyEmailOtpMutation();
  const { mutate, isPending: resendPending } = useResendOtpMutation();

  // handle verify OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const value = { otp: code, token };
      await mutation(value);
      router.push('/jwt/reset-password');
    } catch (error) {
      console.error(error);
    }
  };

  // handle resend OTP
  const resendCode = () => {
    if (cooldown > 0) return; // prevent click when in cooldown
    const value = { token };
    mutate(value);
    setCooldown(30); // start cooldown
  };

 
  // eslint-disable-next-line consistent-return
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setInterval(() => {
        setCooldown((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [cooldown]);

  return (
    <Box maxWidth={420} mx="auto" mt={10} px={2}>
      <Link
        component="button"
        underline="none"
        onClick={() => router.push('/jwt/sign-in')}
        sx={{ display: 'inline-block', mb: 2, fontSize: 14 }}
      >
        ← Back to login
      </Link>

      <Typography variant="h4" fontWeight={700} gutterBottom>
        Verify code
      </Typography>

      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        An authentication code has been sent to your email.
      </Typography>

      <form onSubmit={handleSubmit} noValidate>
        <Stack spacing={2}>
          <TextField
            label="Enter Code"
            type={showCode ? 'text' : 'password'}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowCode(!showCode)} edge="end">
                    {showCode ? <FiEyeOff /> : <FiEye />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Typography variant="caption" sx={{ mt: -1 }}>
            Didn’t receive a code?{' '}
            <Link
              onClick={resendCode}
              component="button"
              color="error"
              underline="none"
              disabled={cooldown > 0 || resendPending}
              sx={{
                pointerEvents: cooldown > 0 || resendPending ? 'none' : 'auto',
                opacity: cooldown > 0 || resendPending ? 0.5 : 1,
              }}
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend'}
            </Link>
          </Typography>

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{
              mt: 1,
              height: 44,
              fontSize: 14,
              textTransform: 'none',
              fontWeight: 600,
              backgroundColor: 'black',
              '&:hover': {
                backgroundColor: '#333',
              },
            }}
          >
            {isPending ? 'Verifying...' : 'Verify'}
          </Button>
        </Stack>
      </form>
    </Box>
  );
};

export default JwtForgotVerifyView;
