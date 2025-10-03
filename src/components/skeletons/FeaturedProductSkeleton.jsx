import { Container, Grid, Skeleton } from '@mui/material'

const FeaturedProductSkeleton = () => {
    return (
        <Container sx={{ mb: 5 }}>
            <Grid container spacing={5}>
                <Grid item md={6} xs={12}>
                    <Skeleton variant='rectangular' height={350}/>
                </Grid>
                <Grid item md={6} xs={12}>
                    <Skeleton variant='rectagular' height={60} sx={{ mb: 3 }} />
                    <Skeleton variant='rectagular' height={55} sx={{ mb: 3 }} />
                    <Skeleton variant='rectagular' height={50} sx={{ mb: 3 }} />
                    <Skeleton variant='rectagular' height={20} sx={{ mb: 3 }} />
                    <Skeleton variant='rectagular' height={20} sx={{ mb: 3 }} />
                    <Skeleton variant='rectagular' height={20} sx={{ mb: 3 }} />
                    <Skeleton variant='rectagular' height={20} sx={{ mb: 3 }} />
                    <Skeleton variant='rectagular' sx={{ width: '50%' }} height={20} />
                </Grid>
            </Grid>
        </Container>
    )
}

export default FeaturedProductSkeleton