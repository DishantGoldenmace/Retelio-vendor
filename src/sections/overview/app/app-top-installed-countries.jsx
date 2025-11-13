import { useNavigate } from 'react-router';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';

import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

export function AppTopInstalledCountries({ title, subheader, list, ...other }) {
  return (
    <Card {...other}>
      <CardHeader title={title} subheader={subheader} />

      <Scrollbar sx={{ minHeight: 254 }}>
        <Box
          sx={{
            p: 3,
            gap: 3,
            minWidth: 360,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {list.map((item) => (
            <CatalogItem key={item.id} item={item} />
          ))}
        </Box>
      </Scrollbar>
    </Card>
  );
}

// ----------------------------------------------------------------------

function CatalogItem({ item }) {
  const getColor = (stock) => {
    if (stock === 0) return 'error';
    if (stock < 20) return 'warning';
    return 'success';
  };
  const getStockText = (stock) => (stock === 0 ? 'Out of stock' : `${stock} in stock`);

  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
      }}
    >
      {/* Product Image */}
      <Box
        component="img"
        src={item.image}
        alt={item.name}
        sx={{
          width: 48,
          height: 48,
          borderRadius: 1,
          objectFit: 'cover',
        }}
      />

      {/* Product Info */}
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle2" noWrap>
          {item.name}
        </Typography>

        <LinearProgress
          variant="determinate"
          value={item.stock === 0 ? 0 : item.stock > 100 ? 100 : item.stock}
          color={getColor(item.stock)}
          sx={{
            my: 0.5,
            height: 6,
            borderRadius: 5,
          }}
        />

        <Typography variant="body2" color="text.secondary">
          {getStockText(item.stock)}
        </Typography>
      </Box>

      {/* Action */}
      <Button
        onClick={() => {
          navigate('/dashboard/product');
        }}
        size="small"
        sx={{ textTransform: 'none', color: 'primary.main' }}
      >
        Go to Catalog →
      </Button>
    </Box>
  );
}
