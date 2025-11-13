import { z as zod } from 'zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import LoadingButton from '@mui/lab/LoadingButton';
import InputAdornment from '@mui/material/InputAdornment';
import FormControlLabel from '@mui/material/FormControlLabel';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Fade from '@mui/material/Fade';

import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';
import { Form, Field } from 'src/components/hook-form';

import { signUp } from 'src/auth/context/jwt';


import useRegisterMutation from './http/useRegisterMutation';
import { PhoneInput } from 'src/components/phone-input';
import useSendVendorOtp from './http/useSendVendorOtp';

import { Navigate, useNavigate } from 'react-router';
import useVerifyMailMutation from 'src/sections/NotImp/http/useVerifyMailMutation';

// Validation schemas
const SignUpSchema = zod
  .object({
    shopName: zod.string().min(1, 'Shop name is required'),
    firstName: zod.string().min(1, 'Owner name is required'),
    lastName: zod.string().min(1, 'Owner surname is required'),
    email: zod.string().email('Invalid email').min(1, 'Email is required'),
    phone: zod.string().min(1, 'Phone number is required'),
    dob: zod.string().min(1, 'Date of birth is required'),
    age: zod.string().min(1, 'Age is required'),
    address: zod.string().min(1, 'Address is required'),
    city: zod.string().min(1, 'City is required'),
    zipCode: zod.string().min(1, 'Zip code is required'),
    referralCode: zod.string().optional(),
    pivaCode: zod.string().optional(),
    password: zod.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: zod.string(),
    agreeToTerms: zod.boolean().refine((val) => val, 'You must agree to terms'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

const OtpSchema = zod.object({
  otp: zod.string().min(4, 'OTP must be at least 4 digits').max(6, 'OTP must be at most 6 digits'),
});

// Verification steps enum
const VERIFICATION_STEPS = {
  METHOD_SELECTION: 'method_selection',
  OTP_INPUT: 'otp_input',
  SUCCESS: 'success',
};

const JwtSignUpView = () => {

  const router = useRouter();
  const navigate = useNavigate();
  const password = useBoolean();
  
  // Form states
  const [errorMsg, setErrorMsg] = useState('');
  const [phoneCode, setPhoneCode] = useState("1");
  
  // Verification modal states
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [verificationStep, setVerificationStep] = useState(VERIFICATION_STEPS.METHOD_SELECTION);
  const [selectedVerificationMethod, setSelectedVerificationMethod] = useState('email');
  const [registeredUserData, setRegisteredUserData] = useState(null);
  const [verificationLoading, setVerificationLoading] = useState(false);
  const [otpValue, setOtpValue] = useState('');
  const [otpError, setOtpError] = useState('');
  const [id, setId] = useState('');
  const [resendCountdown, setResendCountdown] = useState(0);
 

  // Mutations
  const { mutate: registerMutate, isPending: isRegistering } = useRegisterMutation();
  const { mutateAsync: sendOtpMutate, isPending: isSendingOtp } = useSendVendorOtp();

  const {mutateAsync : verifyMutation , isPending: isVerifying} = useVerifyMailMutation()
 

  // Form setup
  const defaultValues = {
    shopName: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    age: '',
    address: '',
    city: '',
    zipCode: '',
    referralCode: '',
    pivaCode: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  };

  const methods = useForm({
    resolver: zodResolver(SignUpSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = methods;

  const watchedDob = watch('dob');

  // Age calculation
  const calculateAge = (birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    
    return age;
  };

  useEffect(() => {
    if (watchedDob) {
      const calculatedAge = calculateAge(watchedDob);
      setValue('age', calculatedAge.toString());
    }
  }, [watchedDob, setValue]);

  // Countdown timer for resend OTP
  useEffect(() => {
    let interval;
    if (resendCountdown > 0) {
      interval = setInterval(() => {
        setResendCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendCountdown]);

  // Registration submission
  const onSubmit = handleSubmit(async (data) => {
    try {
      const rawPhone = (data.phone || '').toString();
      const digitsOnly = rawPhone.replace(/[^\d]/g, '');
      const normalizedPhone = digitsOnly.startsWith(phoneCode)
        ? digitsOnly.slice(phoneCode.length)
        : digitsOnly;
      const fullPhoneNumber = `+${phoneCode}${normalizedPhone}`;

    
      
      const registrationData = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
        phone: fullPhoneNumber, 
        dob: data.dob,
        age: data.age,
        address: data.address,
        city: data.city,
        zipCode: data.zipCode,
        shopName: data.shopName,
        pivaCode: data.pivaCode,
        referralCode: data.referralCode,
      };
    
      setRegisteredUserData(registrationData);
      
      registerMutate(registrationData, {
        onSuccess: (res) => {
          localStorage.setItem('emailForSignUp', res.data?.email);
          setShowVerificationModal(true);
          setVerificationStep(VERIFICATION_STEPS.METHOD_SELECTION);
          setErrorMsg('');
          setId(res.data.data.id);
        },
        onError: (error) => {
          console.error('Registration error:', error);
          setErrorMsg(error?.message || 'Registration failed. Please try again.');
        }
      });
      
    } catch (error) {
      console.error('Submission error:', error);
      setErrorMsg(error?.message || 'An unexpected error occurred.');
    }
  });

  // Verification method selection
  const handleVerificationMethodChange = (event) => {
    setSelectedVerificationMethod(event.target.value);
    setOtpError(''); // Clear any OTP errors when changing method
  };

  
  const handleSendVerification = async () => {
    if (!registeredUserData || !id) return;
    
    setVerificationLoading(true);
    setOtpError('');
    
    try {
      const verificationData = {
        method: selectedVerificationMethod,
        id 
      };

      await sendOtpMutate(verificationData);
      
      if (selectedVerificationMethod === 'email') {
      
        setShowVerificationModal(false);
        navigate("/jwt/mail-confirmation");
      } else {
        // For phone, show OTP input
        setVerificationStep(VERIFICATION_STEPS.OTP_INPUT);
        setResendCountdown(60); // 60 seconds countdown
      }
      
    } catch (error) {
      console.error('Verification send error:', error);
      setOtpError(error?.message || 'Failed to send verification. Please try again.');
    } finally {
      setVerificationLoading(false);
    }
  };


  const handleVerifyOtp = async () => {
    if (!otpValue.trim()) {
      setOtpError('Please enter the OTP');
      return;
    }

    if (otpValue.length < 4) {
      setOtpError('OTP must be at least 4 digits');
      return;
    }

    setVerificationLoading(true);
    setOtpError('');

    try {
       verifyMutation({
        id,
        otp: otpValue,
        method: selectedVerificationMethod,
      }).then(()=>{
        navigate("/jwt/verification");
      })

      // setVerificationStep(VERIFICATION_STEPS.SUCCESS);
      

      
        
    

    } catch (error) {
      console.error('OTP verification error:', error);
      setOtpError(error?.message || 'Invalid OTP. Please try again.');
    } finally {
      setVerificationLoading(false);
    }
  };

  // Resend OTP
  const handleResendOtp = async () => {
    if (resendCountdown > 0) return;

    try {
      await sendOtpMutate({
        method: selectedVerificationMethod,
        id 
      });
      
      setResendCountdown(60);
      setOtpError('');
    } catch (error) {
      setOtpError(error?.message || 'Failed to resend OTP');
    }
  };

  // Modal close handler
  const handleCloseModal = () => {
    setShowVerificationModal(false);
    setVerificationStep(VERIFICATION_STEPS.METHOD_SELECTION);
    setSelectedVerificationMethod('email');
    setOtpValue('');
    setOtpError('');
    setResendCountdown(0);
    setRegisteredUserData(null);
    setId('');
  };

  // Go back to method selection
  const handleBackToMethodSelection = () => {
    setVerificationStep(VERIFICATION_STEPS.METHOD_SELECTION);
    setOtpValue('');
    setOtpError('');
    setResendCountdown(0);
  };

  // Utility functions
  const maskEmail = (email) => {
    if (!email) return '';
    const [username, domain] = email.split('@');
    if (username.length <= 2) return email;
    const maskedUsername = username.substring(0, 2) + '*'.repeat(Math.max(username.length - 2, 0));
    return `${maskedUsername}@${domain}`;
  };

  const maskPhone = (phone) => {
    if (!phone) return '';
    if (phone.length <= 6) return phone;
    return phone.replace(/(\d{3})\d*(\d{3})/, '$1****$2');
  };

  // Render verification modal content based on current step
  const renderModalContent = () => {
    switch (verificationStep) {
      case VERIFICATION_STEPS.METHOD_SELECTION:
        return (
          <>
            <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                <Iconify 
                  icon="solar:shield-check-bold" 
                  sx={{ fontSize: 48, color: 'success.main' }} 
                />
                <Typography variant="h5" component="div">
                  Verify Your Account
                </Typography>
              </Box>
            </DialogTitle>
            
            <DialogContent sx={{ pt: 2 }}>
              <Stack spacing={3}>
                <Typography variant="body1" align="center" color="text.secondary">
                  Choose how you'd like to verify your account to complete the registration process.
                </Typography>

                {otpError && (
                  <Alert severity="error">{otpError}</Alert>
                )}

                <RadioGroup
                  value={selectedVerificationMethod}
                  onChange={handleVerificationMethodChange}
                >
                  <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, p: 2, mb: 2 }}>
                    <FormControlLabel
                      value="email"
                      control={<Radio />}
                      label={
                        <Box>
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <Iconify icon="solar:letter-bold" />
                            <Typography variant="subtitle1">Email Verification</Typography>
                          </Stack>
                          <Typography variant="body2" color="text.secondary">
                            We'll send a verification link to
                          </Typography>
                          <Typography variant="body2" fontWeight="medium">
                            {registeredUserData && maskEmail(registeredUserData.email)}
                          </Typography>
                        </Box>
                      }
                    />
                  </Box>

                  <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, p: 2 }}>
                    <FormControlLabel
                      value="phone"
                      control={<Radio />}
                      label={
                        <Box>
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <Iconify icon="solar:phone-bold" />
                            <Typography variant="subtitle1">SMS Verification</Typography>
                          </Stack>
                          <Typography variant="body2" color="text.secondary">
                            We'll send a verification code to
                          </Typography>
                          <Typography variant="body2" fontWeight="medium">
                            {registeredUserData && maskPhone(registeredUserData.phone)}
                          </Typography>
                        </Box>
                      }
                    />
                  </Box>
                </RadioGroup>
              </Stack>
            </DialogContent>

            <Divider />

            <DialogActions sx={{ p: 3, justifyContent: 'space-between' }}>
              <Button 
                onClick={handleCloseModal}
                variant="outlined"
                color="inherit"
              >
                Cancel
              </Button>
              <LoadingButton
                onClick={handleSendVerification}
                variant="contained"
                loading={verificationLoading}
                loadingPosition="start"
                startIcon={<Iconify icon="solar:arrow-right-bold" />}
                sx={{ minWidth: 140 }}
              >
                {verificationLoading 
                  ? 'Sending...' 
                  : `Send ${selectedVerificationMethod === 'email' ? 'Email' : 'SMS'}`
                }
              </LoadingButton>
            </DialogActions>
          </>
        );

      case VERIFICATION_STEPS.OTP_INPUT:
        return (
          <>
            <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                <IconButton 
                  onClick={handleBackToMethodSelection}
                  sx={{ position: 'absolute', left: 16, top: 16 }}
                >
                  <Iconify icon="solar:arrow-left-bold" />
                </IconButton>
                <Iconify 
                  icon="solar:phone-bold" 
                  sx={{ fontSize: 48, color: 'primary.main' }} 
                />
                <Typography variant="h5" component="div">
                  Enter Verification Code
                </Typography>
              </Box>
            </DialogTitle>
            
            <DialogContent sx={{ pt: 2 }}>
              <Stack spacing={3} alignItems="center">
                <Typography variant="body1" align="center" color="text.secondary">
                  We've sent a verification code to
                </Typography>
                <Typography variant="body1" fontWeight="medium" align="center">
                  {registeredUserData && maskPhone(registeredUserData.phone)}
                </Typography>

                {otpError && (
                  <Alert severity="error" sx={{ width: '100%' }}>{otpError}</Alert>
                )}

                <TextField
                  fullWidth
                  label="Verification Code"
                  value={otpValue}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, ''); // Only digits
                    if (value.length <= 6) {
                      setOtpValue(value);
                      setOtpError(''); // Clear error on input
                    }
                  }}
                  placeholder="Enter 4-6 digit code"
                  inputProps={{
                    maxLength: 6,
                    style: { textAlign: 'center', fontSize: '1.5rem', letterSpacing: '0.5rem' }
                  }}
                  error={!!otpError}
                />

                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body2" color="text.secondary" mb={1}>
                    Didn't receive the code?
                  </Typography>
                  <Button
                    onClick={handleResendOtp}
                    disabled={resendCountdown > 0}
                    variant="text"
                    color="primary"
                  >
                    {resendCountdown > 0 
                      ? `Resend in ${resendCountdown}s` 
                      : 'Resend Code'
                    }
                  </Button>
                </Box>
              </Stack>
            </DialogContent>

            <Divider />

            <DialogActions sx={{ p: 3, justifyContent: 'space-between' }}>
              <Button 
                onClick={handleBackToMethodSelection}
                variant="outlined"
                color="inherit"
              >
                Back
              </Button>
              <LoadingButton
                onClick={handleVerifyOtp}
                variant="contained"
                loading={verificationLoading}
                loadingPosition="start"
                startIcon={<Iconify icon="solar:shield-check-bold" />}
                disabled={!otpValue.trim()}
                sx={{ minWidth: 140 }}
              >
                {isVerifying ? 'Verifying...' : 'Verify'}
              </LoadingButton>
            </DialogActions>
          </>
        );

      case VERIFICATION_STEPS.SUCCESS:
        return (
        
            <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                <Fade in={true}>
                  <Iconify 
                    icon="solar:check-circle-bold" 
                    sx={{ fontSize: 64, color: 'success.main' }} 
                  />
                </Fade>
                <Typography variant="h5" component="div">
                  Verification Successful!
                </Typography>
                <Typography variant="body1" color="text.secondary" align="center">
                  Your account has been verified successfully. Redirecting...
                </Typography>
              </Box>
            </DialogTitle>
          
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={3}>
          <Typography variant="h4">Sign Up</Typography>
          <Typography variant="body2">
            Let&apos;s get you all set up so you can access your personal account.
          </Typography>

          {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

          <Field.Text name="shopName" label="Shop Name" />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Field.Text name="firstName" label="Owner name" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Field.Text name="lastName" label="Owner surname" />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Field.Text name="email" label="Email" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Field.Phone
                name="phone"
                placeholder="Enter phone number"
                country="US"
                phoneCode={phoneCode}
                setPhoneCode={setPhoneCode}
              />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Field.Text
                name="dob"
                label="Date of birth"
                type="date"
                InputLabelProps={{ shrink: true }}
                inputProps={{
                  max: new Date().toISOString().split('T')[0], 
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Field.Text 
                name="age" 
                label="Age" 
                InputProps={{ readOnly: true }}
              />
            </Grid>
          </Grid>

          <Field.Text name="address" label="Address or shipment / delivery point" />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Field.Text name="city" label="City" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Field.Text name="zipCode" label="Zip code" />
            </Grid>
          </Grid>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Field.Text name="referralCode" label="Referral code" />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Field.Text name="pivaCode" label="P-IVA code" />
            </Grid>
          </Grid>

          <Field.Text
            name="password"
            label="Password"
            type={password.value ? 'text' : 'password'}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={password.onToggle} edge="end">
                    <Iconify icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Field.Text
            name="confirmPassword"
            label="Confirm Password"
            type={password.value ? 'text' : 'password'}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={password.onToggle} edge="end">
                    <Iconify icon={password.value ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <FormControlLabel
            control={<Field.Checkbox name="agreeToTerms" />}
            label={
              <>
                I agree to all the{' '}
                <Link href="#" underline="always" color="text.primary">
                  Terms
                </Link>{' '}
                and{' '}
                <Link href="#" underline="always" color="text.primary">
                  Privacy Policies
                </Link>
              </>
            }
          />

          <LoadingButton
            fullWidth
            color="inherit"
            size="large"
            type="submit"
            variant="contained"
            loading={isRegistering}
          >
            Create account
          </LoadingButton>

          <Typography variant="body2" align="center">
            Already have an account?{' '}
            <Link
              component={RouterLink}
              to="/jwt/sign-in"
              variant="subtitle2"
              color="green"
              sx={{ alignSelf: 'flex-end' }}
            >
              Login
            </Link>
          </Typography>
        </Stack>
      </Form>

      {/* Verification Modal with Multi-Step Flow */}
      <Dialog 
        open={showVerificationModal} 
        onClose={verificationStep === VERIFICATION_STEPS.SUCCESS ? undefined : handleCloseModal}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 }
        }}
        disableEscapeKeyDown={verificationStep === VERIFICATION_STEPS.SUCCESS}
      >
        {renderModalContent()}
      </Dialog>
    </>
  );
};

export default JwtSignUpView;