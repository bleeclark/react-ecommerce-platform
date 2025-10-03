import { Container, Grid, Card, CardContent, Skeleton } from '@mui/material'

const ProductListSkeleton = () => {
  const products = [1, 2, 3, 4, 5, 6, 7, 8]

  return (
    <Container sx={{ mb: 5 }}>
      <Grid container spacing={5}>
        {products.map((product, idx) => (
          <Grid key={idx} item lg={3} md={4} sm={6} xs={12}>
            <Card>
              <CardContent>
                <Skeleton variant='rectagular' height={250} sx={{ mb: 3 }} />
                <Skeleton variant='rectagular' height={20} sx={{ mb: 3 }} />
                <Skeleton variant='rectagular' height={20} sx={{ mb: 3 }} />
                <Skeleton variant='rectagular' height={20} sx={{ mb: 3 }} />
                <Skeleton variant='rectagular' sx={{ width: '50%' }} height={20} />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default ProductListSkeleton
