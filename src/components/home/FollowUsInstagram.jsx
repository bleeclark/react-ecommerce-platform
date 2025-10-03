import KeenSliderWrapper from 'src/@core/styles/libs/keen-slider'
import { styled } from '@mui/material/styles'
import { useKeenSlider } from 'keen-slider/react'
import { Container, Box, Typography } from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'
import Translations from 'src/layouts/components/Translations'
import Link from 'next/link'

const Title = styled(Typography)(({ theme }) => ({
  fontSize: 60,
  lineHeight: 1.2,
  flex: 1,
  color: '#444F56',
  marginBottom: 12,
  [theme.breakpoints.down('md')]: {
    fontSize: 40
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: 35
  }
}))

const FollowUsInstagram = ({ images }) => {
  const [sliderRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 6,
      spacing: 20
    },
    breakpoints: {
      '(max-width: 768px)': {
        slides: {
          perView: 4,
          spacing: 20
        }
      },
      '(max-width: 576px)': {
        slides: {
          perView: 2,
          spacing: 20
        }
      }
    }
  })

  return (
    <Box sx={{ py: 6, background: '#fff' }}>
      <Container sx={{ textAlign: 'center' }}>
        <Title variant='h1'>
          <Translations text='Follow Us On Instagram' />
        </Title>
        <CustomChip
          label='@Luxeglow'
          sx={{
            minWidth: 120,
            mb: 4,
            backgroundColor: '#E0EBF2',
            color: '#060047',
            border: '1px solid #B4CFDA'
          }}
        />
        <KeenSliderWrapper>
          <Box ref={sliderRef} className='keen-slider'>
            {images.map((image, idx) => (
              <Box key={idx} className='keen-slider__slide'>
                <Link href={image.url}>
                  <img
                    src={`/uploads/social-media-images/${image.image}`}
                    alt={`slide-${idx + 1}`}
                    style={{ height: '100%', objectFit: 'cover' }}
                  />
                </Link>
              </Box>
            ))}
          </Box>
        </KeenSliderWrapper>
      </Container>
    </Box>
  )
}

export default FollowUsInstagram
