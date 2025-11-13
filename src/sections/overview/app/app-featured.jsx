import Autoplay from 'embla-carousel-autoplay';
import { useNavigate } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';

import { varAlpha } from 'src/theme/styles';

import { Image } from 'src/components/image';
import {
  Carousel,
  useCarousel,
  CarouselDotButtons,
  CarouselArrowBasicButtons,
} from 'src/components/carousel';

// ----------------------------------------------------------------------

export function AppFeatured({ list, sx, ...other }) {
  const carousel = useCarousel({ loop: true }, [Autoplay({ playOnInit: true, delay: 8000 })]);

  return (
    <Card sx={{ bgcolor: 'common.black', ...sx }} {...other}>
      <CarouselDotButtons
        scrollSnaps={carousel.dots.scrollSnaps}
        selectedIndex={carousel.dots.selectedIndex}
        onClickDot={carousel.dots.onClickDot}
        sx={{ top: 16, left: 16, position: 'absolute', color: 'primary.light' }}
      />

      <CarouselArrowBasicButtons
        {...carousel.arrows}
        options={carousel.options}
        sx={{ top: 8, right: 8, position: 'absolute', color: 'common.white' }}
      />

      <Carousel carousel={carousel}>
        {list.map((item) => (
          <CarouselItem key={item.id} item={item} />
        ))}
      </Carousel>
    </Card>
  );
}

// ----------------------------------------------------------------------

function CarouselItem({ item, ...other }) {
  const navigate = useNavigate();
  return (
    <Box sx={{ width: 1, position: 'relative', ...other }}>
      <Box
        sx={{
          p: 3,
          gap: 1,
          width: 1,
          bottom: 0,
          zIndex: 9,
          display: 'flex',
          position: 'absolute',
          color: 'common.white',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        {/* <Typography sx={{ color: 'white' }}>New</Typography> */}

        {/* <Link color="inherit" underline="none" variant="h5" noWrap>
          {item.title}
        </Link> */}

        {/* <Typography variant="body2" noWrap>
          {item.description}
        </Typography> */}
        <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
          <Button
            onClick={() => navigate('/dashboard/product/new')}
            variant="contained"
            sx={{
              width: '140px',
              backgroundColor: '#FF3B30',
              color: 'white',
              '&:hover': {
                backgroundColor: '#3EB31A',
              },
            }}
          >
            Add New Product
          </Button>

          <Button
          onClick={()=>{navigate('/dashboard/product/massive-product')}}
            variant="contained"
            sx={{
              width: '140px',
              backgroundColor: '#3EB34B',
              color: 'white',
              '&:hover': {
                backgroundColor: '#3EB31A',
              },
            }}
          >
            Import via CSV
          </Button>
        </Box>
        <Button
        onClick={()=>{navigate('/dashboard/how-to-upload')}}
          underline="hover"
          sx={{
            mt: 1,
            fontSize: 13,
            color: 'white',
            '&:hover': { color: 'white' },
          }}
        >
          How to upload properly
        </Button>
      </Box>

      <Image
        alt={item.title}
        src={item.coverUrl}
        slotProps={{
          overlay: {
            background: (theme) =>
              `linear-gradient(to bottom, ${varAlpha(theme.vars.palette.common.blackChannel, 0)} 0%, ${theme.vars.palette.common.black} 75%)`,
          },
        }}
        sx={{
          width: 1,
          height: { xs: 288, xl: 320 },
        }}
      />
    </Box>
  );
}
