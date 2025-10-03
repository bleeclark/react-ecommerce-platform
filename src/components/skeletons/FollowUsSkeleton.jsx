import { Container, Grid, Skeleton } from '@mui/material'

const FollowUsSkeleton = () => {
  const images = [1, 2, 3, 4, 5, 6]

  return (
    <Container sx={{ my: 5 }}>
      <Grid container spacing={5}>
        {images.map((image, idx) => (
          <Grid key={idx} item lg={2} md={4} sm={6} xs={12}>
            <Skeleton variant='rectagular' height={180} sx={{ mb: 3 }} />
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default FollowUsSkeleton