import { Box, Container, Grid, Typography, Chip } from '@mui/material'
import Link from 'next/link'
import { styled } from '@mui/material/styles'
import ProductCard from 'src/components/product/ProductCard'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'

const Title = styled(Typography)(({ theme }) => ({
  fontSize: 60,
  flex: 1,
  color: '#444F56',
  marginBottom: 5,
  [theme.breakpoints.down('sm')]: {
    fontSize: 35
  }
}))

const GiftProductList = props => {
  const { i18n } = useTranslation()
  const { mode, products, categories } = props

  return (
    <Box sx={{ background: mode === 'light' ? '#fff' : '#2ff3248', pb: 8 }}>
      <Container>
        <Grid container spacing={6} sx={{ mb: 4 }}>
          <Grid item sm={6} xs={12}>
            <img src='/images/gifts/1.jpg' alt='gift-1' style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </Grid>
          <Grid item sm={6} xs={12}>
            <img src='/images/gifts/2.jpg' alt='gift-1' style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </Grid>
        </Grid>
        <Box
          sx={{
            display: 'flex',
            flexDirection: {
              sm: 'row',
              xs: 'column'
            },
            gap: 5,
            flexWrap: 'wrap',
            alignItems: {
              sm:'center',
              xs: 'unset'
            },
            justifyContent: 'space-between',
            mb: 2
          }}
        >
          <Title variant='h1'>
            <Translations text='Shop Limited' />
            <br /> <Translations text='Edition Gifts' />
          </Title>
          <Typography
            sx={{
              textTransform: 'uppercase',
              fontFamily: 'Inter !important',
              fontSize: 16,
              color: '#3D464F',
              mb: {
                md: 6,
                sm: 4,
                xs: 2
              },
              flex: 1,
              textAlign: 'right'
            }}
          >
            <Translations text='Treat yourself or a loved one to an elemis gift set. From anti-ageing collections to a travel skincare gift set packed with petite essentials, explore our range.' />
          </Typography>
        </Box>
        <Box
          sx={{
            display: 'flex',
            gap: 5,
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: {
              md: 3,
              sm: 0
            }
          }}
        >
          <Typography
            sx={{
              flex: 1,
              flexBasis: 450,
              textTransform: 'uppercase',
              fontFamily: 'Inter !important',
              fontSize: 16,
              color: '#3D464F'
            }}
          >
            <Translations text='Gift the gift of a glowing complexion with our luxury skincare and body products' />
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flex: 1,
              flexBasis: 450,
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'flex-end'
            }}
          >
            {categories.map((category, idx) => (
              <Chip
                key={idx}
                component={Link}
                href={`/products/${category._id}`}
                label={`#${i18n.language === 'en' ? category.enName : category.irName}`}
                color='secondary'
                variant='outlined'
                size='small'
                sx={{
                  my: 1,
                  ml: 1.5,
                  p: 3.5,
                  flex: {
                    sm: 0,
                    xs: 1
                  },
                  background: '#fff',
                  border: '1px solid #B4CFDA',
                  fontFamily: 'Inter !important',
                  fontSize: 14,
                  cursor: 'pointer',
                  color: '#060047'
                }}
              />
            ))}
          </Box>
        </Box>
        <Box sx={{ mt: 8 }}>
          <Grid container spacing={5}>
            {products.map((product, idx) => (
              <Grid key={idx} item xl={3} lg={4} md={6} sm={6} xs={12}>
                <ProductCard product={product} mode={mode} />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  )
}

export default GiftProductList
