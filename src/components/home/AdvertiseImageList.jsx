import KeenSliderWrapper from 'src/@core/styles/libs/keen-slider'
import { useKeenSlider } from 'keen-slider/react'
import { Container, Box } from '@mui/material'
import Link from 'next/link'

const AdvertiseImageList = ({ images }) => {
  const [sliderRef] = useKeenSlider({
    loop: true,
    slides: {
      perView: 3,
      spacing: 20
    },
    breakpoints: {
      '(max-width: 768px)': {
        slides: {
          perView: 3,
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
    <Box sx={{ pb: 8, background: '#fff' }}>
      <Container sx={{ textAlign: 'center' }}>
        <KeenSliderWrapper>
          <Box ref={sliderRef} className='keen-slider'>
            {images.map((image, idx) => (
              <Box key={idx} className='keen-slider__slide'>
                <Link href={image.url}>
                  <img
                    src={`/uploads/advertise-images/${image.image}`}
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

export default AdvertiseImageList
