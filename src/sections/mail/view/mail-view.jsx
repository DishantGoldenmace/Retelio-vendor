import React from 'react';

import {
  Box,
  Grid,
  Card,
  Chip,
  Stack,
  Avatar,
  Button,
  Divider,
  MenuItem,
  TextField,
  Typography,
  Pagination,
} from '@mui/material';

import { DashboardContent } from 'src/layouts/dashboard';

// Use your own icons from src
import bellIcon from '../../../assets/images/bell.png';
import starIcon from '../../../assets/images/star.png';
import alertIcon from '../../../assets/images/alert.png';
import errorIcon from '../../../assets/images/error.png';
import orderIcon from '../../../assets/images/order.png';
import checkIcon from '../../../assets/images/checkkk.png';
import returnIcon from '../../../assets/images/return.png';
import reviewIcon from '../../../assets/images/review.png';
import systemIcon from '../../../assets/images/system.png';
import paymentIcon from '../../../assets/images/paymentt.png';
import calendarIcon from '../../../assets/images/calendar.png';
import settingsIcon from '../../../assets/images/settings.png';

// ----------------------------------------------------------------------
const stats = [
  {
    label: 'Total Notifications',
    value: 47,
    color: '#e6f0ff',
    icon: bellIcon,
    valueColor: 'text.primary',
  },
  {
    label: 'Unread',
    value: 12,
    color: '#fde8e8',
    icon: errorIcon,
    valueColor: 'error.main',
  },
  {
    label: 'Today',
    value: 8,
    color: '#e6f9f0',
    icon: calendarIcon,
    valueColor: 'success.main',
  },
  {
    label: 'Priority',
    value: 5,
    color: '#fff4e0',
    icon: starIcon,
    valueColor: 'warning.main',
  },
];

// ----------------------------------------------------------------------
const notifications = [
  {
    id: 1,
    icon: orderIcon,
    title: 'New Order Received',
    description: 'Order #12345 from Sarah Johnson worth $89.99',
    labels: ['Order', 'Unread'],
    time: '2 min ago',
    color: '#e3f2fd', // light blue
  },
  {
    id: 2,
    icon: paymentIcon,
    title: 'Payment Received',
    description: 'Payment of $156.50 received for order #11987',
    labels: ['Payment', 'Unread'],
    time: '15 min ago',
    color: '#e8f5e9', // light green
  },
  {
    id: 3,
    icon: returnIcon,
    title: 'Return Request',
    description: 'Customer Mike Chen requested return for order #11456',
    labels: ['Return', 'Priority'],
    time: '1 hour ago',
    color: '#fffde7', // light yellow
  },
  {
    id: 4,
    icon: alertIcon,
    title: 'Low Stock Alert',
    description: 'Product "Wireless Headphones" has only 3 units left',
    labels: ['Inventory', 'Read'],
    time: '2 hours ago',
  },
  {
    id: 5,
    icon: reviewIcon,
    title: 'New Review',
    description: 'Emma Davis left a 5-star review for "Bluetooth Speaker"',
    labels: ['Review', 'Read'],
    time: '3 hours ago',
  },
  {
    id: 6,
    icon: systemIcon,
    title: 'System Maintenance',
    description: 'Scheduled maintenance completed successfully',
    labels: ['System', 'Read'],
    time: '1 day ago',
  },
];

export function MailView() {
  const [type, setType] = React.useState('All Types');
  const [status, setStatus] = React.useState('All Status');
  // const router = useRouter();

  // const searchParams = useSearchParams();

  // const selectedLabelId = searchParams.get('label') ?? LABEL_INDEX;

  // const selectedMailId = searchParams.get('id') ?? '';

  // const mdUp = useResponsive('up', 'md');

  // const openNav = useBoolean();

  // const openMail = useBoolean();

  // const openCompose = useBoolean();

  // const { labels, labelsLoading, labelsEmpty } = useGetLabels();

  // const { mails, mailsLoading, mailsError, mailsEmpty } = useGetMails(selectedLabelId);

  // const { mail, mailLoading, mailError } = useGetMail(selectedMailId);

  // const firstMailId = mails.allIds[0] || '';

  // const handleToggleCompose = useCallback(() => {
  //   if (openNav.value) {
  //     openNav.onFalse();
  //   }
  //   openCompose.onToggle();
  // }, [openCompose, openNav]);

  // const handleClickLabel = useCallback(
  //   (labelId) => {
  //     if (!mdUp) {
  //       openNav.onFalse();
  //     }

  //     if (labelId) {
  //       const href =
  //         labelId !== LABEL_INDEX
  //           ? `${paths.dashboard.mail}?label=${labelId}`
  //           : paths.dashboard.mail;
  //       router.push(href);
  //     }
  //   },
  //   [openNav, router, mdUp]
  // );

  // const handleClickMail = useCallback(
  //   (mailId) => {
  //     if (!mdUp) {
  //       openMail.onFalse();
  //     }

  //     const href =
  //       selectedLabelId !== LABEL_INDEX
  //         ? `${paths.dashboard.mail}?id=${mailId}&label=${selectedLabelId}`
  //         : `${paths.dashboard.mail}?id=${mailId}`;

  //     router.push(href);
  //   },
  //   [openMail, router, selectedLabelId, mdUp]
  // );

  // useEffect(() => {
  //   if (mailsError || mailError) {
  //     router.push(paths.dashboard.mail);
  //   }
  // }, [mailError, mailsError, router]);

  // useEffect(() => {
  //   if (!selectedMailId && firstMailId) {
  //     handleClickMail(firstMailId);
  //   }
  // }, [firstMailId, handleClickMail, selectedMailId]);

  // useEffect(() => {
  //   if (openCompose.value) {
  //     document.body.style.overflow = 'hidden';
  //   } else {
  //     document.body.style.overflow = '';
  //   }
  // }, [openCompose.value]);

  return (
    <>
      <DashboardContent
        maxWidth={false}
        sx={{ flex: '1 1 auto', display: 'flex', flexDirection: 'column' }}
      >
        {/* <Typography variant="h4" sx={{ mb: { xs: 3, md: 5 } }}>
          Mail
        </Typography> */}

        <Box sx={{ mt: 4 }}>
          <Grid container spacing={2}>
            {stats.map((item, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    boxShadow: 1,
                  }}
                >
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {item.label}
                    </Typography>
                    <Typography variant="h5" fontWeight={600} color={item.valueColor}>
                      {item.value}
                    </Typography>
                  </Box>
                  <Avatar
                    src={item.icon}
                    variant="rounded"
                    sx={{
                      bgcolor: item.color,
                      width: 40,
                      height: 40,
                    }}
                  />
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box
          sx={{
            p: 2,
            border: '1px solid #e0e0e0',
            borderRadius: 2,
            backgroundColor: 'background.paper',
            mt: 4,
          }}
        >
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            alignItems="center"
            justifyContent="space-between"
          >
            {/* Left section */}
            <Stack direction="row" spacing={1}>
              <Button
                variant="contained"
                color="primary"
                startIcon={
                  <Avatar src={checkIcon} sx={{ width: 20, height: 20, bgcolor: 'transparent' }} />
                }
              >
                Mark All Read
              </Button>

              <Button
                variant="outlined"
                startIcon={
                  <Avatar
                    src={settingsIcon}
                    sx={{ width: 20, height: 20, bgcolor: 'transparent' }}
                  />
                }
              >
                Settings
              </Button>
            </Stack>

            {/* Right section */}
            <Stack direction="row" spacing={1}>
              <TextField select size="small" value={type} onChange={(e) => setType(e.target.value)}>
                <MenuItem value="All Types">All Types</MenuItem>
                <MenuItem value="Alerts">Alerts</MenuItem>
                <MenuItem value="Messages">Messages</MenuItem>
              </TextField>

              <TextField
                select
                size="small"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <MenuItem value="All Status">All Status</MenuItem>
                <MenuItem value="Read">Read</MenuItem>
                <MenuItem value="Unread">Unread</MenuItem>
              </TextField>
            </Stack>
          </Stack>
        </Box>

        {/* <Layout
          sx={{
            p: 1,
            borderRadius: 2,
            flex: '1 1 auto',
            bgcolor: 'background.neutral',
          }}
          slots={{
            header: (
              <MailHeader
                onOpenNav={openNav.onTrue}
                onOpenMail={mailsEmpty ? undefined : openMail.onTrue}
                sx={{ display: { md: 'none' } }}
              />
            ),
            nav: (
              <MailNav
                labels={labels}
                empty={labelsEmpty}
                loading={labelsLoading}
                openNav={openNav.value}
                onCloseNav={openNav.onFalse}
                selectedLabelId={selectedLabelId}
                handleClickLabel={handleClickLabel}
                onToggleCompose={handleToggleCompose}
              />
            ),
            list: (
              <MailList
                mails={mails}
                empty={mailsEmpty}
                loading={mailsLoading || labelsLoading}
                openMail={openMail.value}
                onCloseMail={openMail.onFalse}
                onClickMail={handleClickMail}
                selectedLabelId={selectedLabelId}
                selectedMailId={selectedMailId}
              />
            ),
            details: (
              <MailDetails
                mail={mail}
                empty={mailsEmpty}
                loading={mailsLoading || mailLoading}
                renderLabel={(id) => labels.filter((label) => label.id === id)[0]}
              />
            ),
          }}
        /> */}

        <Card sx={{ p: 2, borderRadius: 2, mt: 4 }}>
          <Typography variant="h6" gutterBottom>
            Recent Notifications
          </Typography>

          {notifications.map((item, index) => (
            <Box
              key={item.id}
              sx={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                p: 2,
                bgcolor: item.color || 'background.paper',
                borderRadius: 2,
                mb: index !== notifications.length - 1 ? 2 : 0,
              }}
            >
              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Avatar
                  src={item.icon}
                  sx={{ bgcolor: 'transparent', width: 36, height: 36 }}
                  variant="rounded"
                />

                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {item.description}
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    {item.labels.map((label) => (
                      <Chip key={label} label={label} size="small" />
                    ))}
                  </Stack>
                </Box>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                {item.time}
              </Typography>
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              px: 1,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Showing 1-6 of 47 notifications
            </Typography>

            <Pagination count={3} page={1} color="primary" />
          </Box>
        </Card>
      </DashboardContent>

      {/* {openCompose.value && <MailCompose onCloseCompose={openCompose.onFalse} />} */}
    </>
  );
}
