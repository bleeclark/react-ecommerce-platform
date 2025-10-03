import { Fragment, useState, useEffect } from 'react'
import Head from 'next/head'
import UserLayout from 'src/layouts/UserLayout'
import { useRouter } from 'next/router'
import {
  Box,
  Container,
  Button,
  Grid,
  Card,
  CardHeader,
  CardContent,
  Typography,
  FormGroup,
  FormLabel,
  FormControlLabel,
  Checkbox,
  Radio,
  Divider,
  RadioGroup
} from '@mui/material'
import ProductCard from 'src/components/product/ProductCard'
import CategoryProductListSkeleton from 'src/components/skeletons/CategoryProductListSkeleton'
import Newsletter from 'src/components/home/Newsletter'
import Footer from 'src/layouts/components/horizontal/Footer'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'
import { useSettings } from 'src/@core/hooks/useSettings'
import Http from 'src/services/Http'

const ProductListByCategory = () => {
  const router = useRouter()
  const { i18n } = useTranslation()
  const [loading, setLoading] = useState(false)
  const { settings } = useSettings()
  const [category, setCategory] = useState({})
  const [brands, setBrands] = useState([])
  const [tags, setTags] = useState([])
  const [products, setProducts] = useState([])
  const [price, setPrice] = useState('lth')
  const limit = 8
  const [total, setTotal] = useState(0)

  useEffect(() => {
    if (router.query.category) {
      fetchCategory(router.query.category)
      fetchFilterOptions()
    }
  }, [router.query])

  useEffect(() => {
    if (router.query.category) fetchProductsByCategory(router.query.category)
  }, [brands, tags, price])

  const fetchFilterOptions = async () => {
    const {
      data: { brands, tags }
    } = await Http.get('/products/filter-options')
    setBrands(
      brands.map(brand => {
        return {
          ...brand,
          checked: false
        }
      })
    )
    setTags(
      tags.map(tag => {
        return {
          ...tag,
          checked: false
        }
      })
    )
  }

  const fetchCategory = async id => {
    const { data } = await Http.get(`/categories/${id}`)
    setCategory(data)
  }

  const fetchProductsByCategory = async id => {
    setLoading(true)

    const { data } = await Http.get(`/products`, {
      params: {
        category: id,
        price,
        brands: brands.filter(brand => brand.checked === true).map(brand => brand._id),
        tags: tags.filter(tag => tag.checked === true).map(tag => tag._id),
        skip: 0,
        limit: limit
      }
    })

    setProducts(data.products)
    setTotal(data.total)
    setTimeout(() => setLoading(false), 500)
  }

  const fetchProductsMore = async () => {
    setLoading(true)

    const { data } = await Http.get(`/products`, {
      params: {
        category: router.query.category,
        price,
        brands: brands.filter(brand => brand.checked === true).map(brand => brand._id),
        tags: tags.filter(tag => tag.checked === true).map(tag => tag._id),
        skip: products.length,
        limit: limit
      }
    })
    setProducts(products.concat(data.products))
    setTotal(data.total)
    setTimeout(() => setLoading(false), 500)
  }

  const handleBrandsChange = ev => {
    setBrands(
      brands.map(brand => {
        if (brand._id === ev.target.value) {
          return { ...brand, checked: ev.target.checked }
        }

        return { ...brand }
      })
    )
  }

  const handleTagsChange = ev => {
    setTags(
      tags.map(tag => {
        if (tag._id === ev.target.value) {
          return { ...tag, checked: ev.target.checked }
        }

        return { ...tag }
      })
    )
  }

  return (
    <Fragment>
      <Head>
        <meta http-equiv='Content-Language' content='ar' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta
          name='description'
          content='منتجات تجميل من أشهر العلامات التجارية الفاخرة في فئات مختلفة على أنتي أجمل. اكتشف وتمتع بتجربة تسوق فاخرة.'
        />
        <meta name='keywords' content='أنتي أجمل، منتجات تجميل، علامات تجارية فاخرة، مكياج، فئات، جمال' />
        <title>فئات المنتجات - أنتي أجمل</title>
      </Head>
      <Box
        sx={{
          py: 5,
          backgroundImage: category.image ? `url(/uploads/categories/${category.image})` : `url(${process.env.NEXT_PUBLIC_URL}/images/category.jpg)`,
          backgroundSize: 'contain',
          backgroundPosition: 'top left',
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#f6f6f6',
          transform: settings.direction == 'rtl' && 'scaleX(-1)'
        }}
      >
        <Container sx={{ transform: settings.direction === 'rtl' && 'scaleX(-1)' }}>
          <Box sx={{ maxWidth: { lg: '75%', md: '85%', sm: '100%' } }}>
            <Typography variant='h1'>{i18n.language === 'en' ? category?.enName : category?.irName}</Typography>
            <Typography variant='h6' sx={{ whiteSpace: 'pre-line' }}>
              {i18n.language === 'en' ? category?.enDescription : category?.irDescription}
            </Typography>
          </Box>
        </Container>
      </Box>
      <Box sx={{ py: 7, background: '#fff' }}>
        <Container>
          <Grid container spacing={5}>
            <Grid item lg={3.1} md={4} xs={12}>
              <Card sx={{ borderRadius: 0, position: 'sticky', top: 110 }}>
                <CardHeader
                  title={
                    <Typography variant='h5'>
                      <Translations text='Filters By' />:
                    </Typography>
                  }
                  sx={{ py: 4 }}
                />
                <Divider />
                <CardContent>
                  <Box sx={{ mb: 2 }}>
                    <FormLabel component={Typography} variant='h6'>
                      <Translations text='Brand' />
                    </FormLabel>
                    <FormGroup sx={{ pl: 4 }}>
                      {brands.map((brand, idx) => (
                        <FormControlLabel
                          key={idx}
                          label={brand.name}
                          value={brand._id}
                          control={<Checkbox checked={brand.checked} onChange={handleBrandsChange} />}
                          sx={{ '& .MuiButtonBase-root': { p: 1 } }}
                        />
                      ))}
                    </FormGroup>
                  </Box>
                  <Box sx={{ mb: 2 }}>
                    <FormLabel component={Typography} variant='h6'>
                      <Translations text='Price' />
                    </FormLabel>
                    <RadioGroup sx={{ pl: 4 }} value={price} onChange={ev => setPrice(ev.target.value)}>
                      <FormControlLabel
                        label={<Translations text='Low to High' />}
                        value='lth'
                        control={<Radio />}
                        sx={{ '& .MuiButtonBase-root': { p: 1 } }}
                      />
                      <FormControlLabel
                        label={<Translations text='High to Low' />}
                        value='htl'
                        control={<Radio />}
                        sx={{ '& .MuiButtonBase-root': { p: 1 } }}
                      />
                    </RadioGroup>
                  </Box>
                  <Box>
                    <FormLabel component={Typography} variant='h6'>
                      <Translations text='Tag' />
                    </FormLabel>
                    <FormGroup sx={{ pl: 4 }}>
                      {tags.map((tag, idx) => (
                        <FormControlLabel
                          key={idx}
                          label={i18n.language === 'en' ? tag.enName : tag.irName}
                          value={tag._id}
                          control={<Checkbox checked={tag.checked} onChange={handleTagsChange} />}
                          sx={{ '& .MuiButtonBase-root': { p: 1 } }}
                        />
                      ))}
                    </FormGroup>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            <Grid item lg={8.9} md={8} xs={12}>
              {!loading ? (
                <Box>
                  <Grid container spacing={5} sx={{ py: 8 }}>
                    {products.map((product, idx) => (
                      <Grid item key={idx} lg={4} md={6} sm={6} xs={12}>
                        <ProductCard product={product} mode={settings.mode} />
                      </Grid>
                    ))}
                  </Grid>
                  {products.length < total && (
                    <Box sx={{ textAlign: 'center' }}>
                      <Button
                        variant='outlined'
                        sx={{
                          borderRadius: 50,
                          background: '#F5FBFF',
                          fontFamily: 'Inter !important',
                          px: 8,
                          py: 3,
                          borderColor: '#B4CFDA',
                          color: '#444F56'
                        }}
                        onClick={fetchProductsMore}
                      >
                        LOADING MORE
                      </Button>
                    </Box>
                  )}
                </Box>
              ) : (
                <CategoryProductListSkeleton />
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Newsletter />
      <Footer />
    </Fragment>
  )
}

ProductListByCategory.getLayout = page => <UserLayout>{page}</UserLayout>
ProductListByCategory.guestGuard = true

export default ProductListByCategory
