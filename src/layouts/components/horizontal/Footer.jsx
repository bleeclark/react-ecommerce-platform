import { useState, useEffect } from 'react'
import { Box, Container, Grid, Button, IconButton, Typography } from '@mui/material'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Icon from 'src/@core/components/icon'

// import LanguageDropdown from 'src/@core/layouts/components/shared-components/LanguageDropdown'
import { styled } from '@mui/material/styles'
import { useSettings } from 'src/@core/hooks/useSettings'
import { useTranslation } from 'react-i18next'
import Translations from '../Translations'
import Http from 'src/services/Http'

const LinkStyled = styled(Link)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  textDecoration: 'none',
  marginRight: theme.spacing(8),
  marginBottom: theme.spacing(5),
  [theme.breakpoints.down('sm')]: {
    justifyContent: 'center',
    marginRight: theme.spacing(0)
  }
}))

const FooterLink = styled(Button)(({ theme }) => ({
  fontFamily: 'Inter !important',
  borderRadius: 50,
  minWidth: 150,
  flex: {
    sm: 0,
    xs: 1
  },
  marginRight: theme.spacing(2),
  paddingTop: 6,
  paddingBottom: 6,
  color: '#444F56',
  backgroundColor: '#fafafa',
  marginTop: theme.spacing(1),
  marginBottom: theme.spacing(1),
  '&.active': {
    backgroundColor: '#E0EBF2',
    borderColor: '#B4CFDA'
  },
  '&:hover': {
    backgroundColor: '#E0EBF2',
    borderColor: '#B4CFDA'
  }
}))

const Footer = () => {
  const { i18n } = useTranslation()
  const { settings, saveSettings } = useSettings()
  const router = useRouter()
  const [socialLinks, setSocialLinks] = useState([])
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchFooterCategories()
  }, [])

  const fetchFooterCategories = async () => {
    const { data } = await Http.get('/home/footers')
    setCategories(data.categories)
    setSocialLinks(data.socialLinks)
  }

  return (
    <Box sx={{ py: 10, background: '#fff' }}>
      <Container>
        <LinkStyled href='/'>
          <img
            src={`/images/${settings.mode == 'dark' ? 'logo.svg' : 'logo-dark.svg'}`}
            width='180'
            height='45'
            alt='logo'
          />
        </LinkStyled>
        <Grid container spacing={5}>
          <Grid item lg={9} md={8}>
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                mb: 4,
                flexDirection: {
                  sm: 'row',
                  xs: 'column'
                }
              }}
            >
              {categories.map((category, idx) => (
                <FooterLink
                  key={idx}
                  component={Link}
                  variant='outlined'
                  color='secondary'
                  href={`/products/${category._id}`}
                  className={router.asPath === `/products/${category._id}/` && 'active'}
                >
                  #{i18n.language === 'en' ? category.enName : category.irName}
                </FooterLink>
              ))}
            </Box>
            <Box>
              <Box component={Link} href='/' sx={{ mr: 8, color: '#8A9198', fontSize: 16, textDecoration: 'none' }}>
                <Translations text='LuxeGlow All Right Reserved' />
              </Box>
              <Box
                component={Link}
                href='/privacy-policy'
                sx={{ mr: 8, color: '#8A9198', fontSize: 16, textDecoration: 'none' }}
              >
                <Translations text='Privacy Policy' />
              </Box>
              <Box
                component={Link}
                href='/terms-and-use'
                sx={{ mr: 8, color: '#8A9198', fontSize: 16, textDecoration: 'none' }}
              >
                <Translations text='Terms of Use' />
              </Box>
            </Box>
          </Grid>
          <Grid item lg={3} md={4}>
            <Box
              sx={{
                mb: 1,
                mt: { md: -10, sm: 0 },
                display: 'flex',
                alignItems: 'center',
                justifyContent: {
                  sm: 'unset',
                  xs: 'center'
                }
              }}
            >
              {socialLinks.map((socialLink, idx) => (
                <IconButton
                  key={idx}
                  component={Link}
                  color='secondary'
                  href={socialLink.url}
                  target='_blank'
                  sx={{ mr: 2 }}
                >
                  <Box
                    component='img'
                    src={`/uploads/social-links/${socialLink.icon}`}
                    sx={{ width: 30, height: 30, objectFit: 'cover' }}
                  />
                </IconButton>
              ))}
            </Box>
            <Typography sx={{ ml: 2, mb: 2, fontFamily: 'Inter !important' }}>
              <Translations text='Experience the ultimate luxury with our premium cosmetic products.' />
            </Typography>
            <Typography sx={{ ml: 2, mb: 2, fontFamily: 'Inter !important' }}>hello@entiajmal.com</Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default Footer
