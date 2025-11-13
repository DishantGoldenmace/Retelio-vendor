import { z as zod } from 'zod';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { isValidPhoneNumber } from 'react-phone-number-input/input';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

import { fData } from 'src/utils/format-number';
import { toast } from 'src/components/snackbar';
import { Form, Field, schemaHelper } from 'src/components/hook-form';

import useUpdateProfileMutation from './http/useUpdateProfileMutation';
import { useAppSelector } from 'src/store/reduxHook';
import { useGetProfileData } from './http/useGetProfileData';
import { LoadingScreen } from 'src/components/loading-screen';

// ----------------------------------------------------------------------

export const UpdateUserSchema = zod.object({
  firstName: zod.string().min(1, { message: 'First name is required!' }),
  lastName: zod.string().min(1, { message: 'Last name is required!' }),
  email: zod
    .string()
    .min(1, { message: 'Email is required!' })
    .email({ message: 'Enter a valid email!' }),
  vendorImage: schemaHelper.file({
    message: { required_error: 'Profile image is required!' },
  }),
  phone: schemaHelper.phoneNumber({ isValidPhoneNumber }),
  country: schemaHelper.objectOrNull({
    message: { required_error: 'Country is required!' },
  }),
  address: zod.string().min(1, { message: 'Address is required!' }),
  state: zod.string().min(1, { message: 'State is required!' }),
  city: zod.string().min(1, { message: 'City is required!' }),
  zipCode: zod.string().min(1, { message: 'Zip code is required!' }),
  vatNumber: zod.string().optional(),
  about: zod.string().min(1, { message: 'About is required!' }),
  isPublic: zod.boolean(),
});

// ----------------------------------------------------------------------

export function AccountGeneral() {
  const user = useAppSelector((state) => state.user.user);
  
  const [openSuspendDialog, setOpenSuspendDialog] = useState(false);

  const handleOpenSuspendDialog = () => setOpenSuspendDialog(true);
  const handleCloseSuspendDialog = () => setOpenSuspendDialog(false);

  const handleConfirmSuspend = () => {
    console.log('Account suspended');
    toast.success('Account suspended');
    setOpenSuspendDialog(false);
  };

  const imageUrl = import.meta.env.VITE_SERVER_URL 
  const {data , isLoading } = useGetProfileData()

  const { mutateAsync, isPending } = useUpdateProfileMutation();

  console.log(data?.firstName)

  const methods = useForm({
    mode: 'all',
    resolver: zodResolver(UpdateUserSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      vendorImage: null,
      phone: '',
      country: '',
      address: '',
      state: '',
      city: '',
      zipCode: '',
      vatNumber: '',
      about: '',
      isPublic: false,
    },
  });

  const { reset, setValue, watch } = methods;

  useEffect(() => {
    if (data) {
      const profileImageUrl = data.profile ? `${imageUrl}/uploads/vendor/${data.profile}` : null;
      
      reset({
        firstName: data.firstName || '',
        lastName: data.lastName || '',
        email: data.email || '',
        vendorImage: profileImageUrl,
        phone: data.phone || '',
        country: data.address?.country || '',
        address: data.address?.address || '',
        state: data.address?.state || '',
        city: data.address?.city || '',
        zipCode: data.address?.zipCode || '',
        vatNumber: data.vatNumber || '',
        about: data.about || '',
        isPublic: data.isPublic || false,
      });
    }
  }, [data, reset, imageUrl]);

  const {
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  // eslint-disable-next-line no-shadow
  const onSubmit = handleSubmit(async (data) => {
    try {
      const formData = new FormData();

      formData.append('firstName', data.firstName);
      formData.append('lastName', data.lastName);
      formData.append('email', data.email);
      formData.append('phone', data.phone);
      formData.append('about', data.about);
      formData.append('vatNumber', data.vatNumber || '');
      formData.append('isPublic', String(data.isPublic));

      if (data.vendorImage instanceof File) {
        formData.append('vendorImage', data.vendorImage);
      }
      formData.append('address[address]', data.address);
      formData.append('address[city]', data.city);
      formData.append('address[state]', data.state);
      formData.append('address[zipCode]', data.zipCode);
      formData.append('address[country]', data.country?.label || data.country);
      

      await mutateAsync(formData);

      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong!');
    }
  });

  if(isLoading){
    return <LoadingScreen/>
  }

  return (
    <Form methods={methods} onSubmit={onSubmit}>
      <Grid container spacing={3}>
        <Grid xs={12} md={4}>
          <Card
            sx={{
              pt: 10,
              pb: 5,
              px: 3,
              textAlign: 'center',
            }}
          >
            <Field.UploadAvatar
              name="vendorImage"
              maxSize={3145728}
              accept="image/*"
              helperText={
                <Typography
                  variant="caption"
                  sx={{
                    mt: 3,
                    mx: 'auto',
                    display: 'block',
                    textAlign: 'center',
                    color: 'text.disabled',
                  }}
                >
                  Allowed *.jpeg, *.jpg, *.png, *.gif
                  <br /> max size of {fData(3145728)}
                </Typography>
              }
            />

            <Field.Switch
              name="isPublic"
              labelPlacement="start"
              label="Public profile"
              sx={{ mt: 5 }}
            />
            <Button
              variant="soft"
              color="inherit"
              sx={{ mt: 3, mr: 4 }}
              onClick={handleOpenSuspendDialog}
            >
              Suspend Account
            </Button>

            <Button variant="soft" color="error" sx={{ mt: 3 }}>
              Delete user
            </Button>
          </Card>
        </Grid>

        <Grid xs={12} md={8}>
          <Card sx={{ p: 3 }}>
            <Box
              rowGap={3}
              columnGap={2}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                sm: 'repeat(2, 1fr)',
              }}
            >
              <Field.Text name="firstName" label="First Name" />
              <Field.Text name="lastName" label="Last Name" />
              <Field.Text name="email" label="Email" />
              <Field.Phone name="phone" label="Phone Number" />
              <Field.Text name="address" label="Address" />
              <Field.CountrySelect
                name="country"
                label="Country"
                placeholder="Choose a country"
              />
              <Field.Text name="state" label="State/Region" />
              <Field.Text name="city" label="City" />
              <Field.Text name="zipCode" label="Zip Code" />
              <Field.Text name="vatNumber" label="VAT / Tax ID (if applicable)" />
            </Box>

            <Stack spacing={3} alignItems="flex-end" sx={{ mt: 3 }}>
              <Field.Text name="about" multiline rows={4} label="About" />

              <LoadingButton
                type="submit"
                variant="contained"
                loading={isSubmitting || isPending}
              >
                Save changes
              </LoadingButton>
            </Stack>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={openSuspendDialog} onClose={handleCloseSuspendDialog}>
        <DialogTitle>Confirm Suspension</DialogTitle>
        <DialogContent>
          <Typography sx={{ fontSize: 14 }}>
            Are you sure you want to suspend your account?
            <br />
            All your products will be temporarily removed from the marketplace
            and made unavailable for purchase.
            <br />
            You can reactivate your account anytime from this page.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseSuspendDialog} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleConfirmSuspend}
            variant="contained"
            color="error"
          >
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Form>
  );
}