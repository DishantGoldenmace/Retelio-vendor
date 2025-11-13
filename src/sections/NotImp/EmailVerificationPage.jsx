import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import { Mail } from 'lucide-react';
import useVerifyMailMutation from './http/useVerifyMailMutation';




const EmailVerificationPage = () => {
  const [isResending, setIsResending] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [emailSent, setEmailSent] = useState(false);

  const userEmail =  localStorage.getItem('emailForSignUp') || '' ;

  useEffect(() => {
    let interval;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);


  

  const navigate = useNavigate()

  const handleGoBack = () => {
   navigate(-1)
  };

  const handleOpenEmailClient = () => {
   
    window.location.href = 'mailto:';
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper
        elevation={24}
        sx={{
          p: 6,
          borderRadius: 3,
          background: 'linear-gradient(145deg, #ffffff 0%, #f8f9ff 100%)',
          border: '1px solid',
          borderColor: 'divider',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -20,
            right: -20,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            opacity: 0.1,
            zIndex: 0,
          }}
        />
        
        <Stack spacing={4} alignItems="center" position="relative" zIndex={1}>
 
          <Box
            sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3EB34B 0%, #2E8B3E 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
              '0%': {
              boxShadow: '0 0 0 0 rgba(62, 179, 75, 0.4)',   
              },
            '70%': {
             boxShadow: '0 0 0 20px rgba(62, 179, 75, 0)',
              },
         '100%': {
          boxShadow: '0 0 0 0 rgba(62, 179, 75, 0)',
          },
},

            }}
          >
            <Mail size={40} color="white" />
          </Box>

          {/* Main Content */}
          <Box textAlign="center">
            <Typography 
              variant="h4" 
              fontWeight="bold" 
              gutterBottom
              sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Check Your Email
            </Typography>
            
            <Typography variant="body1" color="text.secondary" sx={{  lineHeight: 1.6 }}>
              Mail sent successfully
            </Typography>

            

            {/* <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
              Click the verification link in the email to activate your account. 
              The link will expire in <strong>24 hours</strong>.
            </Typography> */}
          </Box>

          {/* Success Message */}
          {emailSent && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 3,
                py: 1.5,
                borderRadius: 2,
                backgroundColor: 'rgba(46, 125, 50, 0.1)',
                border: '1px solid rgba(46, 125, 50, 0.3)',
                animation: 'slideIn 0.3s ease-out',
                '@keyframes slideIn': {
                  from: {
                    opacity: 0,
                    transform: 'translateY(-10px)',
                  },
                  to: {
                    opacity: 1,
                    transform: 'translateY(0)',
                  },
                },
              }}
            >
              {/* <CheckCircle size={20} color="#2e7d32" /> */}
              <Typography variant="body2" sx={{ color: '#2e7d32', fontWeight: 500 }}>
                Verification email sent successfully!
              </Typography>
            </Box>
          )}

          <Divider sx={{ width: '100%', my: 2 }} />

          {/* Action Buttons */}
          <Stack direction="column" spacing={2} width="100%">
            <Button
              variant="contained"
              size="large"
              onClick={handleOpenEmailClient}
              sx={{
                py: 1.5,
               background: 'linear-gradient(135deg, #3EB34B 0%, #2E8B3E 100%)',
'&:hover': {
  background: 'linear-gradient(135deg, #36A048 0%, #267D34 100%)',
},


                borderRadius: 2,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 600,
              }}
            >
              Open Mail 
            </Button>
{/* 
            <Button
              variant="outlined"
              size="large"
              onClick={handleResendEmail}
              disabled={isResending || resendTimer > 0}
              startIcon={
                isResending ? (
                  <CircularProgress size={20} />
                ) : (
                  // 
                  null
                )
              }
              sx={{
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontSize: '0.95rem',
                fontWeight: 500,
                borderColor: 'primary.main',
                '&:hover': {
                  borderColor: 'primary.dark',
                  backgroundColor: 'rgba(25, 118, 210, 0.08)',
                },
              }}
            >
              {isResending 
                ? 'Sending...' 
                : resendTimer > 0 
                  ? `Resend in ${resendTimer}s`
                  : 'Resend Email'
              }
            </Button> */}
          </Stack>

          {/* Help Text */}
          <Box textAlign="center" sx={{ mt: 4 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Didn't receive the email? Check your spam folder or try a different email address.
            </Typography>
            
            <Button
              variant="text"
              // startIcon={<ArrowBack size={16} />}
              onClick={handleGoBack}
              sx={{
                color: 'text.secondary',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              Back to Sign Up
            </Button>
          </Box>
        </Stack>
      </Paper>


        
    </Container>
  );
};

export default EmailVerificationPage;