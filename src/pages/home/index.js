import { useState, useEffect, Fragment } from 'react'
import Head from 'next/head'
import UserLayout from 'src/layouts/UserLayout'
import { useSettings } from 'src/@core/hooks/useSettings'
import Http from 'src/services/Http'
import { Container, Box, Typography } from '@mui/material'
import { styled } from '@mui/material/styles'
import FeaturedCarousel from 'src/components/home/FeaturedCarousel'
import FeaturedProductSkeleton from 'src/components/skeletons/FeaturedProductSkeleton'
import EssentialProductList from 'src/components/home/EssentialProductList'
import GiftProductList from 'src/components/home/GiftProductList'
import ProductListSkeleton from 'src/components/skeletons/ProductListSkeleton'
import BrandList from 'src/components/home/BrandList'
import CategoryList from 'src/components/home/CategoryList'
import AdvertiseImageList from 'src/components/home/AdvertiseImageList'
import AdvertiseSkeleton from 'src/components/skeletons/AdvertiseSkeleton'
import FollowUsInstagram from 'src/components/home/FollowUsInstagram'
import FollowUsSkeleton from 'src/components/skeletons/FollowUsSkeleton'
import Newsletter from 'src/components/home/Newsletter'
import Footer from 'src/layouts/components/horizontal/Footer'
import Translations from 'src/layouts/components/Translations'

const Title = styled(Typography)(({ theme }) => ({
  fontSize: 80,
  color: '#444F56',
  textAlign: 'center',
  lineHeight: '100px',
  marginBottom: 20,
  [theme.breakpoints.down('md')]: {
    fontSize: 50,
    lineHeight: '70px',
    marginBottom: 15
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: 30,
    lineHeight: '40px',
    marginBottom: 10
  }
}))

const Home = () => {
  const { settings } = useSettings()
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [discounts, setDiscounts] = useState([])
  const [essentialCategories, setEssentialCategories] = useState([])
  const [essentialProducts, setEssentialProducts] = useState([])
  const [giftCategories, setGiftCategories] = useState([])
  const [giftProducts, setGiftProducts] = useState([])
  const [brands, setBrands] = useState([])
  const [socialMediaImages, setSocialMediaImages] = useState([])
  const [categories, setCategories] = useState([])
  const [advertiseImages, setAdvertiseImages] = useState([])

  useEffect(() => {
    init()
  }, [])

  const init = async () => {
    const { data } = await Http.get('/home/init')
    setFeaturedProducts(data.featuredProducts)
    setDiscounts(data.discounts)
    setEssentialCategories(data.essentialCategories)
    setEssentialProducts(data.essentialProducts)
    setGiftCategories(data.giftCategories)
    setGiftProducts(data.giftProducts)
    setBrands(data.brands)
    setSocialMediaImages(data.socialMediaImages)
    setCategories(data.categories)
    setAdvertiseImages(data.advertiseImages)
  }

  return (
    <Fragment>
      <Head>
        <meta http-equiv="Content-Language" content="ar" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="مع أنتي أجمل، اكتشف أفضل المنتجات التجميلية من أشهر العلامات التجارية الفاخرة في العالم. منتجات أصلية وعالية الجودة مع تجربة تسوق لا مثيل لها." />
        <meta name="keywords" content="أنتي أجمل، منتجات تجميل، علامات تجارية فاخرة، مكياج، جمال، فاخر" />
        <title>أنتي أجمل - بيع منتجات التجميل من أشهر العلامات التجارية الفاخرة</title>
      </Head>
      <Box>
        <Container>
          <Title variant='h1'>
            <Translations text='Discover the Beauty of' />{' '}
            <Box component='span' sx={{ fontFamily: 'SentaSans' }}>
              <Translations text='LuxeGlow' />
            </Box>{' '}
            <Translations text='Skincare' />
          </Title>
        </Container>
        {featuredProducts.length > 0 ? (
          <FeaturedCarousel products={featuredProducts} direction={settings.direction} discounts={discounts} />
        ) : (
          <FeaturedProductSkeleton />
        )}
      </Box>
      {essentialProducts.length > 0 ? (
        <EssentialProductList
          products={essentialProducts}
          categories={essentialCategories}
          mode={settings.mode}
          direction={settings.direction}
        />
      ) : (
        <ProductListSkeleton />
      )}
      {giftProducts.length > 0 ? (
        <GiftProductList
          products={giftProducts}
          categories={giftCategories}
          mode={settings.mode}
          direction={settings.direction}
        />
      ) : (
        <ProductListSkeleton />
      )}
      {categories.length > 0 && <CategoryList categories={categories}/>}
      {advertiseImages.length > 0 ? <AdvertiseImageList images={advertiseImages} /> : <AdvertiseSkeleton />}
      <BrandList brands={brands} mode={settings.mode} />
      {socialMediaImages.length > 0 ? <FollowUsInstagram images={socialMediaImages} /> : <FollowUsSkeleton />}
      <Newsletter />
      <Footer />
    </Fragment>
  )
}

Home.getLayout = page => <UserLayout>{page}</UserLayout>
Home.guestGuard = true

export default Home
