import { useState } from 'react'
import { Container, Box, Typography, Button } from '@mui/material'
import { useRouter } from 'next/router'
import { useTranslation } from 'react-i18next'

const CategoryList = ({ categories }) => {
  const { i18n } = useTranslation()
  const router = useRouter()
  const [isShowAll, setIsShowAll] = useState(false)

  return (
    <Container sx={{ pt: 5, pb: 10 }}>
      <Typography variant='h1' sx={{ textAlign: 'center', fontSize: { lg: 60, md: 40, sm: 30 }, mb: 5 }}>
        خرید بر اساس طبقه بندی
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 5, mb: 5 }}>
        {isShowAll
          ? categories.map((category, idx) => (
              <Box key={idx} onClick={() => router.push(`/products/${category._id}`)} sx={{ cursor: 'pointer' }}>
                <Box
                  component='img'
                  src={`/uploads/categories/${category.image}`}
                  alt='image'
                  sx={{ width: 160, height: 160, borderRadius: 50 }}
                />
                <Typography sx={{ textAlign: 'center', textDecoration: 'none', fontSize: 25 }}>
                  {i18n.language === 'en' ? category.enName : category.irName}
                </Typography>
              </Box>
            ))
          : categories
              .filter((category, idx) => idx < 6)
              .map((category, idx) => (
                <Box key={idx} onClick={() => router.push(`/products/${category._id}`)} sx={{ cursor: 'pointer' }}>
                  <Box
                    component='img'
                    src={`/uploads/categories/${category.image}`}
                    alt='image'
                    sx={{ width: 160, height: 160, borderRadius: 50 }}
                  />
                  <Typography sx={{ textAlign: 'center', textDecoration: 'none', fontSize: 25 }}>
                    {i18n.language === 'en' ? category.enName : category.irName}
                  </Typography>
                </Box>
              ))}
      </Box>
      {categories.length > 6 && !isShowAll && (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Button variant='text' onClick={() => setIsShowAll(true)}>
            View more
          </Button>
        </Box>
      )}
    </Container>
  )
}

export default CategoryList
