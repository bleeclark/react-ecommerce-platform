import { Fragment } from 'react'
import { Box, Container, Divider } from '@mui/material'

const BrandList = ({ brands }) => {
  return (
    <Fragment>
      <Divider />
      <Box sx={{ py: 8, background: '#fff' }}>
        <Container sx={{ display: 'flex', flexWrap: 'wrap' }}>
          {brands.map((brand, idx) => (
            <Box
              key={idx}
              sx={{
                p: 2,
                flex: {
                  sm: 0,
                  xs: 1
                },
                textAlign: { sm: 'left', xs: 'center' }
              }}
            >
              <img
                src={`/uploads/brands/${brand.image}`}
                width={200}
                height={50}
                style={{ objectFit: 'contain', paddingTop: 5, paddingBottom: 5 }}
                alt={brand.name}
              />
            </Box>
          ))}
        </Container>
      </Box>
      <Divider />
    </Fragment>
  )
}

export default BrandList
