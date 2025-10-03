import { Box, Container, Grid, Typography, Chip } from '@mui/material'
import { styled } from '@mui/material/styles'
import Link from 'next/link'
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

const EssentialProductList = props => {
  const { i18n } = useTranslation()
  const { mode, categories, products } = props

  return (
    <Box sx={{ background: mode === 'light' ? '#fff' : '#2ff3248', py: 8 }}>
      <Container>
        <Box
          sx={{
            display: 'flex',
            flexDirection: {
              sm: 'row',
              xs: 'column'
            },
            flexWrap: 'wrap',
            alignItems: {
              sm: 'center',
              xs: 'unset'
            },
            justifyContent: 'space-between',
            mb: 3
          }}
        >
          <Title variant='h1'>
            <Translations text='Essential' />
            <br /> <Translations text='Care For Skin' />
          </Title>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', flex: 1, alignItems: 'center', justifyContent: 'flex-end' }}>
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

export default EssentialProductList
