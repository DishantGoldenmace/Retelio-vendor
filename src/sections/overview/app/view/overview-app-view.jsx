import Box from '@mui/material/Box';
// import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Unstable_Grid2';
import { Card, Button, Typography  } from '@mui/material';

import { DashboardContent } from 'src/layouts/dashboard';
// import illustrationMotivation from 'src/assets/images/illustration-motivation.png';
// import { SeoIllustration } from 'src/assets/illustrations';
import {
  _appAuthors,
  // _appRelated,
  _appFeatured,
  _appInvoices,
  _appInstalled,
  _returnReviews,
} from 'src/_mock';

// import { svgColorClasses } from 'src/components/svg-color';

import { useNavigate } from 'react-router-dom';
// import { useMockedUser } from 'src/auth/hooks';
// import { AppWidget } from '../app-widget';
// import { AppWelcome } from '../app-welcome';
import { AppFeatured } from '../app-featured';
import { ReturntToReview } from './return-review';
import { AppTopAuthors } from '../app-top-authors';
// import { AppTopRelated } from '../app-top-related';
// import { AppAreaInstalled } from '../app-area-installed';
import { OrderToConfirm } from '../order-to-confirm';
import { AppWidgetSummary } from '../app-widget-summary';
// import { AppCurrentDownload } from '../app-current-download';
import { AppTopInstalledCountries } from '../app-top-installed-countries';

// ----------------------------------------------------------------------

export function OverviewAppView() {
  // const { user } = useMockedUser();
  const navigate = useNavigate();

  const theme = useTheme();

  return (
    <DashboardContent maxWidth="xl">
      <Grid container spacing={3}>
        {/* <Grid xs={12} md={8}>
          <AppWelcome
            title={`Congratulations  ${user?.displayName} !`}
            description="Best seller of the month You have done 57.6% more sales today."
            // img={<SeoIllustration hideBackground />}
            img={<img src={illustrationMotivation} alt="Custom Illustration" />}
            action={
              <Button
                variant="contained"
                sx={{
                  backgroundColor: 'black',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: '#333', // optional: slightly lighter on hover
                  },
                }}
              >
                Go now
              </Button>
            }
          />
        </Grid>

        <Grid xs={12} md={4}>
          <AppFeatured list={_appFeatured} />
        </Grid> */}

        <Grid xs={12} md={4}>
          <AppWidgetSummary
            title="Total Sales"
            percent={8.2}
            total={18765}
            chart={{
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [15, 18, 12, 51, 68, 11, 39, 37],
            }}
            onClick={() => navigate('/dashboard/sales-overview')}
            sx={{ cursor: 'pointer' }}
          />
        </Grid>

        <Grid xs={12} md={4}>
          <AppWidgetSummary
            title="Pending Balance"
            percent={86.6}
            total={4876}
            chart={{
              colors: [theme.vars.palette.info.main],
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [20, 41, 63, 33, 28, 35, 50, 46],
            }}
          />
        </Grid>

        <Grid xs={12} md={4}>
          <AppWidgetSummary
            title="Orders to Fulfill"
            percent={73.9}
            total={678}
            chart={{
              colors: [theme.vars.palette.error.main],
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
              series: [18, 19, 31, 8, 16, 37, 12, 33],
            }}
          />
        </Grid>

        {/* <Grid xs={12} md={6} lg={4}>
          <AppCurrentDownload
            title="Sale by categories"
            subheader="Downloaded by operating system"
            chart={{
              series: [
                { label: 'Mens', value: 12244 },
                { label: 'Women', value: 53345 },
                { label: 'Kids', value: 44313 },
              ],
            }}
          />
        </Grid> */}

        {/* <Grid xs={12} md={6} lg={8}>
          <AppAreaInstalled
            title="Yearly sales"
            subheader="(+43%) than last year"
            chart={{
              categories: [
                'Jan',
                'Feb',
                'Mar',
                'Apr',
                'May',
                'Jun',
                'Jul',
                'Aug',
                'Sep',
                'Oct',
                'Nov',
                'Dec',
              ],
              series: [
                {
                  name: '2022',
                  data: [
                    { name: 'Total income', data: [12, 10, 18, 22, 20, 12, 8, 21, 20, 14, 15, 16] },
                    { name: 'Total expenses', data: [12, 10, 18, 22, 20, 12, 8, 21, 20, 14, 15, 16] },
                  ],
                },
                {
                  name: '2023',
                  data: [
                    { name: 'Total income', data: [6, 18, 14, 9, 20, 6, 22, 19, 8, 22, 8, 17] },
                    { name: 'Total expenses', data: [6, 18, 14, 9, 20, 6, 22, 19, 8, 22, 8, 17] },
                  ],
                },
                {
                  name: '2024',
                  data: [
                    { name: 'Total income', data: [6, 20, 15, 18, 7, 24, 6, 10, 12, 17, 18, 10] },
                    { name: 'Total expenses', data: [6, 20, 15, 18, 7, 24, 6, 10, 12, 17, 18, 10] },
                  ],
                },
              ],
            }}
          />
        </Grid> */}

        <Grid xs={12} lg={12}>
          <OrderToConfirm
            title="Orders to Confirm"
            tableData={_appInvoices}
            headLabel={[
              { id: 'id', label: 'Order' },
              { id: 'date', label: 'Date' },
              { id: 'customer', label: 'Customer' },
              { id: 'status', label: 'Status' },
              { id: '' },
            ]}
          />
        </Grid>
        <Grid xs={12} lg={12}>
          <ReturntToReview
            title="Returns to Review"
            tableData={_returnReviews}
            headLabel={[
              { id: 'product', label: 'Product' },

              { id: 'customer', label: 'Customer' },

              { id: 'reason', label: 'Reason' },

              { id: '' },
            ]}
          />
        </Grid>

        {/* <Grid xs={12} md={12} lg={12}>
          <AppTopRelated title="Related applications" list={_appRelated} />
        </Grid> */}

        <Grid xs={12} md={6} lg={8}>
          <AppTopInstalledCountries
            title="Catalog Status"
            subheader="This month"
            list={_appInstalled}
          />
        </Grid>
        <Grid xs={12} md={4}>
          <AppFeatured list={_appFeatured} />
        </Grid>
        <Grid xs={12} md={6} lg={8}>
          <AppTopAuthors title="Critical Notifications" list={_appAuthors} />
        </Grid>

        <Grid xs={12} md={6} lg={4}>
          <Card
            onClick={() => {
              navigate('/dashboard/stripe-earning');
            }}
            sx={{ p: 3, borderRadius: 2 }}
          >
            <Typography variant="h5" sx={{ mb: 1 }}>
              Total earn via stripe
            </Typography>

            <Typography variant="h3" sx={{ mb: 3 }}>
              $9,990
            </Typography>

            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Total sales</Typography>
                <Typography fontWeight={600}>€50,000</Typography>
              </Box>
            </Box>

            <Box sx={{ mb: 0.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography color="text.secondary">Pending Earnings</Typography>
                <Typography fontWeight={600}>€10,000</Typography>
              </Box>
            </Box>

            <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>
              Possible returns (within 14 days)
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography color="text.secondary">Refunded</Typography>
              <Typography fontWeight={600}>$93.10</Typography>
            </Box>

            <Button
              variant="contained"
              fullWidth
              sx={{
                mb: 2,
                backgroundColor: '#3EB34B',
                '&:hover': { backgroundColor: '#28b163' },
              }}
            >
              Stripe connected
            </Button>

            <Typography
              variant="body2"
              sx={{
                textAlign: 'center',
                color: 'text.primary',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              View all payments
            </Typography>
          </Card>
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
