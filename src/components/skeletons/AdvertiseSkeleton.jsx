import { Container, Grid, Skeleton } from '@mui/material'

const FollowUsSkeleton = () => {
  const images = [1, 2]

  return (
    <Container sx={{ mb: 5 }}>
      <Grid container spacing={5}>
        {images.map((image, idx) => (
          <Grid key={idx} item sm={6} xs={12}>
            <Skeleton variant='rectagular' height={350} sx={{ mb: 3 }} />
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default FollowUsSkeleton
