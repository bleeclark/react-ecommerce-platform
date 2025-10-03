import { Fragment, useState, useEffect } from 'react'
import Head from 'next/head'
import UserLayout from 'src/layouts/UserLayout'
import { useRouter } from 'next/router'
import { Box, Container, Grid } from '@mui/material'
import ProductMainCarousel from 'src/components/product/ProductMainCarousel'
import ProductMainCard from 'src/components/product/ProductMainCard'
import NewProductList from 'src/components/product/NewProductList'
import FollowUsInstagram from 'src/components/home/FollowUsInstagram'
import Newsletter from 'src/components/home/Newsletter'
import Footer from 'src/layouts/components/horizontal/Footer'
import { useSettings } from 'src/@core/hooks/useSettings'
import Http from 'src/services/Http'
import GiftProductList from 'src/components/home/GiftProductList'
import FollowUsSkeleton from 'src/components/skeletons/FollowUsSkeleton'
import ProductListSkeleton from 'src/components/skeletons/ProductListSkeleton'
import FeaturedProductSkeleton from 'src/components/skeletons/FeaturedProductSkeleton'

const ProductDetail = () => {
  const router = useRouter()
  const { settings } = useSettings()
  const [product, setProduct] = useState({})
  const [discount, setDiscount] = useState({})
  const [newProducts, setNewProducts] = useState([])
  const [giftCategories, setGiftCategories] = useState([])
  const [giftProducts, setGiftProducts] = useState([])
  const [deliveryOptions, setDeliveryOptions] = useState([])
  const [socialMediaImages, setSocialMediaImage] = useState([])

  useEffect(() => {
    if (router.query.id) {
      fetchProduct(router.query.id)
    }
  }, [router.query])

  useEffect(() => {
    fetchDeliveryOptions()
    fetchNewProducts()
    fetchGiftProducts(fetchSocialMediaImages())
  }, [])

  const fetchProduct = async id => {
    const { data } = await Http.get(`/products/${id}`)
    setProduct(data.product)
    setDiscount(data.discount)
  }

  const fetchDeliveryOptions = async () => {
    const { data } = await Http.get(`/checkout/delivery-options`)
    setDeliveryOptions(data)
  }

  const fetchNewProducts = async () => {
    const { data } = await Http.get(`/products`, {
      params: {
        isNew: true
      }
    })
    setNewProducts(data.products)
  }

  const fetchGiftProducts = async () => {
    const { data } = await Http.get(`/products/gift`)
    setGiftCategories(data.categories)
    setGiftProducts(data.products)
  }

  const fetchSocialMediaImages = async () => {
    const { data } = await Http.get('/social-media-images')
    setSocialMediaImage(data)
  }

  return (
    <Fragment>
      <Head>
        <meta http-equiv='Content-Language' content='ar' />
        <meta name='viewport' content='width=device-width, initial-scale=1.0' />
        <meta
          name='description'
          content='استعرض واشترِ منتجات التجميل من أشهر العلامات التجارية الفاخرة على أنتي أجمل. تفاصيل المنتج، السعر، المواصفات، وآراء العملاء.'
        />
        <meta name='keywords' content='أنتي أجمل، منتجات تجميل، علامات تجارية فاخرة، مكياج، منتج، سعر' />
        <title>اسم المنتج - أنتي أجمل</title>
      </Head>
      <Box>
        {Object.keys(product).length > 0 ? (
          <Container>
            <Grid container columnSpacing={6} rowSpacing={6}>
              <Grid item md={6.5} xs={12}>
                <ProductMainCarousel images={product.images} direction={settings.direction} />
              </Grid>
              <Grid item md={5.5} xs={12}>
                <ProductMainCard
                  product={product}
                  deliveryOptions={deliveryOptions}
                  discount={discount}
                  direction={settings.direction}
                  mode={settings.mode}
                />
              </Grid>
            </Grid>
          </Container>
        ) : (
          <FeaturedProductSkeleton />
        )}
      </Box>
      {newProducts.length > 0 ? (
        <NewProductList products={newProducts} mode={settings.mode} />
      ) : (
        <ProductListSkeleton />
      )}
      {giftProducts.length > 0 ? (
        <GiftProductList products={giftProducts} categories={giftCategories} mode={settings.mode} />
      ) : (
        <ProductListSkeleton />
      )}
      {socialMediaImages.length > 0 ? <FollowUsInstagram images={socialMediaImages} /> : <FollowUsSkeleton />}
      <Newsletter />
      <Footer />
    </Fragment>
  )
}

ProductDetail.getLayout = page => <UserLayout>{page}</UserLayout>
ProductDetail.guestGuard = true

export default ProductDetail
