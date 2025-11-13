import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import Switch from '@mui/material/Switch';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import { Grid, Button, Avatar } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { _roles } from 'src/_mock';

import { toast } from 'src/components/snackbar';
import { Field, schemaHelper } from 'src/components/hook-form';

import BankAccountModal from './bank-account-modal';
import kycIcon from '../../../assets/images/kyc.png';
import editIcon from '../../../assets/images/edit.png';
import bankIcon from '../../../assets/images/bank.png';
import plusIcon from '../../../assets/images/plus.png';
import { EditProfileModal } from './edit-profile-modal';
import checkIcon from '../../../assets/images/check.png';
import userPhoto from '../../../assets/images/userPhoto.png';
import verifiedIcon from '../../../assets/images/verified.png';
import personIcon from '../../../assets/images/personicon.png';
import disconnectIcon from '../../../assets/images/disconnect.png';

// ----------------------------------------------------------------------

export const NewJobSchema = zod.object({
  title: zod.string().min(1, { message: 'Title is required!' }),
  content: zod.string().min(1, { message: 'Content is required!' }),
  employmentTypes: zod.string().array().nonempty({ message: 'Choose at least one option!' }),
  role: schemaHelper.objectOrNull({
    message: { required_error: 'Role is required!' },
  }),
  skills: zod.string().array().nonempty({ message: 'Choose at least one option!' }),
  workingSchedule: zod.string().array().nonempty({ message: 'Choose at least one option!' }),
  locations: zod.string().array().nonempty({ message: 'Choose at least one option!' }),
  expiredDate: schemaHelper.date({
    message: { required_error: 'Expired date is required!' },
  }),
  salary: zod.object({
    price: zod.number().min(1, { message: 'Price is required!' }),
    // Not required
    type: zod.string(),
    negotiable: zod.boolean(),
  }),
  benefits: zod.string().array().nonempty({ message: 'Choose at least one option!' }),
  // Not required
  experience: zod.string(),
});

export function TourListView({ currentJob }) {
  const router = useRouter();
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const [userDetails, setUserDetails] = useState({
    name: 'Hafsa Humaira',
    id: 'CL789456',
    email: 'hafsa@email.com',
    phone: '9876543210',
    country: 'India',
    city: 'Mumbai',
    address: '123, ABC Street, Mumbai',
    role: 'CEO',
  });

  const [connectedAccounts, setConnectedAccounts] = useState([
    {
      bankName: 'Royal Bank of Canada',
      accountType: 'Primary Checking Account',
      accountEnding: '4567',
      connectedSince: 'Jan 15, 2025',
      consentExpires: 'Jan 15, 2026',
    },
    {
      bankName: 'TD Canada Trust',
      accountType: 'Savings Account',
      accountEnding: '8901',
      connectedSince: 'Dec 1, 2024',
      consentExpires: 'Dec 1, 2025',
    },
  ]);

  const handleAddAccount = (newAccount) => {
    const formattedAccount = {
      bankName: newAccount.bankName,
      accountType: 'New Bank Account',
      accountEnding: newAccount.accountNumber.slice(-4),
      connectedSince: new Date().toLocaleDateString(),
      consentExpires: 'Next Year',
    };
    setConnectedAccounts([...connectedAccounts, formattedAccount]);
  };

  const defaultValues = useMemo(
    () => ({
      title: currentJob?.title || '',
      content: currentJob?.content || '',
      employmentTypes: currentJob?.employmentTypes || [],
      experience: currentJob?.experience || '1 year exp',
      role: currentJob?.role || _roles[1],
      skills: currentJob?.skills || [],
      workingSchedule: currentJob?.workingSchedule || [],
      locations: currentJob?.locations || [],
      expiredDate: currentJob?.expiredDate || null,
      salary: currentJob?.salary || {
        type: 'Hourly',
        price: 0,
        negotiable: false,
      },
      benefits: currentJob?.benefits || [],
    }),
    [currentJob]
  );

  const methods = useForm({
    mode: 'all',
    resolver: zodResolver(NewJobSchema),
    defaultValues,
  });

  const {
    reset,
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (currentJob) {
      reset(defaultValues);
    }
  }, [currentJob, defaultValues, reset]);

  const onSubmit = handleSubmit(async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      reset();
      toast.success(currentJob ? 'Update success!' : 'Create success!');
      router.push(paths.dashboard.job.root);
      console.info('DATA', data);
    } catch (error) {
      console.error(error);
    }
  });

  const renderDetails = (
    <Card>
      <CardHeader title="Details" subheader="Title, short description, image..." sx={{ mb: 3 }} />

      <Divider />

      <Stack spacing={3} sx={{ p: 3 }}>
        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Title</Typography>
          <Field.Text name="title" placeholder="Ex: Software Engineer..." />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Content</Typography>
          <Field.Editor name="content" sx={{ maxHeight: 480 }} />
        </Stack>
      </Stack>
    </Card>
  );

  const renderProperties = (
    <Card>
      <CardHeader
        title="Properties"
        subheader="Additional functions and attributes..."
        sx={{ mb: 3 }}
      />

      <Divider />

      {/* <Stack spacing={3} sx={{ p: 3 }}>
        <Stack spacing={1}>
          <Typography variant="subtitle2">Employment type</Typography>
          <Field.MultiCheckbox
            row
            name="employmentTypes"
            options={JOB_EMPLOYMENT_TYPE_OPTIONS}
            sx={{ gap: 4 }}
          />
        </Stack>

        <Stack spacing={1}>
          <Typography variant="subtitle2">Experience</Typography>
          <Field.RadioGroup
            row
            name="experience"
            options={JOB_EXPERIENCE_OPTIONS}
            sx={{ gap: 4 }}
          />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Role</Typography>
          <Field.Autocomplete
            name="role"
            autoHighlight
            options={_roles.map((option) => option)}
            getOptionLabel={(option) => option}
            renderOption={(props, option) => (
              <li {...props} key={option}>
                {option}
              </li>
            )}
          />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Skills</Typography>
          <Field.Autocomplete
            name="skills"
            placeholder="+ Skills"
            multiple
            disableCloseOnSelect
            options={JOB_SKILL_OPTIONS.map((option) => option)}
            getOptionLabel={(option) => option}
            renderOption={(props, option) => (
              <li {...props} key={option}>
                {option}
              </li>
            )}
            renderTags={(selected, getTagProps) =>
              selected.map((option, index) => (
                <Chip
                  {...getTagProps({ index })}
                  key={option}
                  label={option}
                  size="small"
                  color="info"
                  variant="soft"
                />
              ))
            }
          />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Working schedule</Typography>
          <Field.Autocomplete
            name="workingSchedule"
            placeholder="+ Schedule"
            multiple
            disableCloseOnSelect
            options={JOB_WORKING_SCHEDULE_OPTIONS.map((option) => option)}
            getOptionLabel={(option) => option}
            renderOption={(props, option) => (
              <li {...props} key={option}>
                {option}
              </li>
            )}
            renderTags={(selected, getTagProps) =>
              selected.map((option, index) => (
                <Chip
                  {...getTagProps({ index })}
                  key={option}
                  label={option}
                  size="small"
                  color="info"
                  variant="soft"
                />
              ))
            }
          />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Locations</Typography>
          <Field.CountrySelect multiple name="locations" placeholder="+ Locations" />
        </Stack>

        <Stack spacing={1.5}>
          <Typography variant="subtitle2">Expired</Typography>

          <Field.DatePicker name="expiredDate" />
        </Stack>

        <Stack spacing={2}>
          <Typography variant="subtitle2">Salary</Typography>

          <Controller
            name="salary.type"
            control={control}
            render={({ field }) => (
              <Box gap={2} display="grid" gridTemplateColumns="repeat(2, 1fr)">
                {[
                  {
                    label: 'Hourly',
                    icon: <Iconify icon="solar:clock-circle-bold" width={32} sx={{ mb: 2 }} />,
                  },
                  {
                    label: 'Custom',
                    icon: <Iconify icon="solar:wad-of-money-bold" width={32} sx={{ mb: 2 }} />,
                  },
                ].map((item) => (
                  <Paper
                    component={ButtonBase}
                    variant="outlined"
                    key={item.label}
                    onClick={() => field.onChange(item.label)}
                    sx={{
                      p: 2.5,
                      borderRadius: 1,
                      typography: 'subtitle2',
                      flexDirection: 'column',
                      ...(item.label === field.value && {
                        borderWidth: 2,
                        borderColor: 'text.primary',
                      }),
                    }}
                  >
                    {item.icon}
                    {item.label}
                  </Paper>
                ))}
              </Box>
            )}
          />

          <Field.Text
            name="salary.price"
            placeholder="0.00"
            type="number"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Box sx={{ typography: 'subtitle2', color: 'text.disabled' }}>$</Box>
                </InputAdornment>
              ),
            }}
          />
          <Field.Switch name="salary.negotiable" label="Salary is negotiable" />
        </Stack>

        <Stack spacing={1}>
          <Typography variant="subtitle2">Benefits</Typography>
          <Field.MultiCheckbox
            name="benefits"
            options={JOB_BENEFIT_OPTIONS}
            sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)' }}
          />
        </Stack>
      </Stack> */}
    </Card>
  );

  const renderActions = (
    <Box display="flex" alignItems="center" flexWrap="wrap">
      <FormControlLabel
        control={<Switch defaultChecked inputProps={{ id: 'publish-switch' }} />}
        label="Publish"
        sx={{ flexGrow: 1, pl: 3 }}
      />

      <LoadingButton
        type="submit"
        variant="contained"
        size="large"
        loading={isSubmitting}
        sx={{ ml: 2 }}
      >
        {!currentJob ? 'Create job' : 'Save changes'}
      </LoadingButton>
    </Box>
  );

  return (
    <>
      <Box
        sx={{
          px: 4, // Padding left & right
          py: 3, // Padding top & bottom
          borderRadius: 2,
          // backgroundColor: '#f9f9f9',
        }}
      >
        <Typography variant="h6" gutterBottom>
          User Profile
        </Typography>

        <Grid container spacing={3}>
          {/* Left Card */}
          <Grid item xs={12} md={8}>
            <Paper
              elevation={2}
              sx={{
                p: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderRadius: 2,
              }}
            >
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar src={userPhoto} alt="User" sx={{ width: 56, height: 56 }} />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    Welcome, Hafsa Humaira!
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Client ID: #CL789456
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1} mt={1}>
                    <img src={checkIcon} alt="Verify" width={16} height={16} />
                    <Typography variant="body2" color="success.main">
                      Verify account
                    </Typography>
                  </Stack>
                </Box>
              </Stack>

              <Button
                variant="outlined"
                color="success"
                onClick={() => setOpenEditModal(true)}
                startIcon={<img src={editIcon} alt="Edit" width={16} height={16} />}
              >
                Edit Profile
              </Button>
            </Paper>
          </Grid>

          {/* Right Card */}
          <Grid item xs={12} md={4}>
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2, height: '100%' }}>
              <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                <img src={kycIcon} alt="KYC" width={20} height={20} />
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  KYC Information
                </Typography>
              </Stack>
              <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                <img src={verifiedIcon} alt="Verified" width={16} height={16} />
                <Typography variant="body2" color="success.main">
                  Verified
                </Typography>
              </Stack>
              <Typography variant="caption" color="text.secondary">
                LAST UPDATED
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                15 Jan 2025
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Box>
          <Typography variant="h4" gutterBottom>
            Connected Accounts
          </Typography>

          <Card
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              p: 2,
              borderRadius: 2,
              boxShadow: 1,
              mt: 2,
            }}
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              {/* Bank Icon */}
              <Avatar
                src={bankIcon}
                sx={{
                  width: 48,
                  height: 48,
                  bgcolor: 'transparent',
                }}
              />

              {/* Bank Details */}
              <Box>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Typography
                    variant="caption"
                    sx={{
                      backgroundColor: 'success.light',
                      color: 'success.main',
                      px: 1,
                      py: 0.2,
                      borderRadius: 1,
                      fontWeight: 500,
                    }}
                  >
                    Active
                  </Typography>
                </Stack>
                <Typography variant="subtitle1" fontWeight={600}>
                  Royal Bank of Canada
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Connected on April 19, 2025
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  •••• 4567
                </Typography>
              </Box>
            </Stack>

            {/* Disconnect Button */}
            <Button
              variant="contained"
              sx={{
                bgcolor: 'error.main',
                color: '#fff',
                '&:hover': { bgcolor: 'error.dark' },
              }}
              startIcon={
                <Avatar
                  src={disconnectIcon}
                  sx={{
                    width: 20,
                    height: 20,
                    bgcolor: 'transparent',
                  }}
                />
              }
            >
              Disconnect
            </Button>
          </Card>
        </Box>

        <Card
          sx={{
            p: 3,
            borderRadius: 2,
            boxShadow: 1,
            mt: 4,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1} mb={2}>
            <Avatar
              src={personIcon}
              sx={{
                bgcolor: 'transparent',
                width: 24,
                height: 24,
              }}
            />
            <Typography variant="subtitle1" fontWeight={600} color="text.primary">
              Personal Information
            </Typography>
          </Stack>

          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <Typography variant="caption" color="text.secondary">
                FULL NAME
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                Sarah Emily Johnson
              </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="caption" color="text.secondary">
                DATE OF BIRTH
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                15 March 1990
              </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="caption" color="text.secondary">
                EMAIL
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                sarah.johnson@email.com
              </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
              <Typography variant="caption" color="text.secondary">
                CONTACT
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                +1 (555) 123-4567
              </Typography>
            </Grid>

            <Grid item xs={12} md={8}>
              <Typography variant="caption" color="text.secondary">
                ADDRESS
              </Typography>
              <Typography variant="body1" fontWeight={600}>
                123 Maple Street, Suite 405
                <br />
                Toronto, ON M5V 2T6
              </Typography>
            </Grid>
          </Grid>
        </Card>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" fontWeight={600} mb={2}>
            Connected Banking Accounts
          </Typography>

          <Grid container spacing={3}>
            {connectedAccounts.map((account, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    boxShadow: 2,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Avatar src={bankIcon} sx={{ bgcolor: 'transparent', width: 32, height: 32 }} />
                    <Typography variant="caption" color="success.main">
                      Active
                    </Typography>
                  </Stack>

                  <Box mb={2}>
                    <Typography variant="subtitle1" fontWeight={600}>
                      {account.bankName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {account.accountType}
                    </Typography>
                    <Typography variant="body2" mt={1}>
                      Account ending in •••• {account.accountEnding}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={1}>
                      Connected since: {account.connectedSince}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Consent expires: {account.consentExpires}
                    </Typography>
                  </Box>

                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Button size="small" endIcon="→" sx={{ textTransform: 'none' }}>
                      View Details
                    </Button>
                    <Switch defaultChecked color="primary" />
                  </Stack>
                </Card>
              </Grid>
            ))}

            {/* Add New Account Card */}
            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  p: 3,
                  border: '2px dashed #ccc',
                  borderRadius: 2,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                }}
              >
                <Avatar
                  src={plusIcon}
                  sx={{ bgcolor: 'transparent', width: 32, height: 32, mb: 1 }}
                />
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Connect New Bank Account
                </Typography>
                <Button variant="contained" size="small" onClick={() => setOpenModal(true)}>
                  Add Account
                </Button>
              </Box>
            </Grid>
          </Grid>

          <BankAccountModal
            open={openModal}
            onClose={() => setOpenModal(false)}
            onSave={handleAddAccount}
          />
        </Box>

        <EditProfileModal
          open={openEditModal}
          onClose={() => setOpenEditModal(false)}
          userDetails={userDetails}
          onSave={(updatedData) => setUserDetails(updatedData)}
        />
      </Box>
      {/* <Form methods={methods} onSubmit={onSubmit}>
        <Stack spacing={{ xs: 3, md: 5 }} sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>
          {renderDetails}

          {renderProperties}

          {renderActions}
        </Stack>
      </Form> */}
    </>
  );
}
