import { Box, Container, Grid, Typography } from '@mui/material'
import { styled } from '@mui/material/styles'
import ProductCard from './ProductCard'
import Translations from 'src/layouts/components/Translations'

const Title = styled(Typography)(({ theme }) => ({
  fontSize: 60,
  flex: 1,
  color: '#444F56',
  marginBottom: 35,
  [theme.breakpoints.down('sm')]: {
    fontSize: 35,
    marginBottom: 30
  }
}))

const NewProductList = ({ products, mode }) => {
  return (
    <Box sx={{ py: 6, background: '#fff' }}>
      <Container>
        <Title variant='h1'>
          <Translations text='New In' sx={{ textTransform: 'uppercase' }} />
        </Title>
        <Grid container spacing={5}>
          {products.map((product, idx) => (
            <Grid key={idx} item xl={3} lg={4} md={4} sm={6} xs={12}>
              <ProductCard product={product} mode={mode} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}

export default NewProductList
