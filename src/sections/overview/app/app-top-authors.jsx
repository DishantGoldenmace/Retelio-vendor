import { useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Avatar from '@mui/material/Avatar';
import { Stack, Button } from '@mui/material';
import CardHeader from '@mui/material/CardHeader';

import { orderBy } from 'src/utils/helper';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function AppTopAuthors({ title, subheader, list, ...other }) {
  const navigate = useNavigate();
  return (
    <Card {...other}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ px: 1, pt: 1 }}
      >
        <CardHeader title={title} subheader={subheader} />

        <Button
          onClick={() => navigate('/dashboard/notification')}
          size="small"
          color="inherit"
          endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} sx={{ ml: -0.5 }} />}
          sx={{ textTransform: 'none' }} // For normal casing
        >
          View all
        </Button>
      </Stack>

      <Box
        sx={{
          p: 3,
          gap: 3,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {orderBy(list, ['totalFavorites'], ['desc']).map((item, index) => (
          <Item key={item.id} item={item} index={index} />
        ))}
      </Box>
    </Card>
  );
}

function Item({ item, index, sx, ...other }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(item.link);
  };
  return (
    <Box
      onClick={handleClick}
      sx={{
        gap: 2,
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',

        ...sx,
      }}
      {...other}
    >
      <Avatar alt={item.name} src={item.avatarUrl} sx={{ width: 32, height: 32 }} />

      <Box flexGrow={1}>
        <Box sx={{ typography: 'subtitle2' }}>{item.message}</Box>
        <Box
          sx={{
            gap: 0.5,
            mt: 0.5,
            alignItems: 'center',
            typography: 'caption',
            display: 'inline-flex',
            color: 'text.secondary',
          }}
        >
          {item.date}
          {/* {fShortenNumber(item.totalFavorites)} */}
          <p>. order</p>
        </Box>
      </Box>

      {/* <Box
        sx={{
          width: 40,
          height: 40,
          display: 'flex',
          borderRadius: '50%',
          alignItems: 'center',
          color: 'primary.main',
          justifyContent: 'center',
          bgcolor: (theme) => varAlpha(theme.vars.palette.primary.mainChannel, 0.08),
          ...(index === 1 && {
            color: 'info.main',
            bgcolor: (theme) => varAlpha(theme.vars.palette.info.mainChannel, 0.08),
          }),
          ...(index === 2 && {
            color: 'error.main',
            bgcolor: (theme) => varAlpha(theme.vars.palette.error.mainChannel, 0.08),
          }),
        }}
      >
        <Iconify width={24} icon="solar:cup-star-bold" />
      </Box> */}
    </Box>
  );
}
