import Link from 'next/link'
import { Box, Button } from '@mui/material'
import { useRouter } from 'next/router'

// import LanguageDropdown from 'src/@core/layouts/components/shared-components/LanguageDropdown'
import CartDrawer from './CartDrawer'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'
import { styled } from '@mui/material/styles'

const HeaderLink = styled(Button)(({ theme }) => ({
  fontFamily: 'Inter !important',
  borderRadius: 50,
  minWidth: 80,
  marginRight: theme.spacing(2),
  paddingTop: 8,
  paddingBottom: 8,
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

const AppBarContent = props => {
  const { navItems, settings, saveSettings } = props
  const router = useRouter()
  const { i18n } = useTranslation()

  return (
    <Box sx={{ display: 'flex', flex: 1, alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', flex: 1, justifyContent: 'center', alignItems: 'center', px: 5 }}>
        {navItems.map((item, idx) => (
          <HeaderLink
            key={idx}
            component={Link}
            href={item.path}
            variant='outlined'
            color='secondary'
            size='small'
            className={router.asPath === `${item.path}/` && 'active'}
          >
            #{i18n.language === 'en' ? item.enTitle : item.irTitle}
          </HeaderLink>
        ))}
      </Box>
      <Box>
        <HeaderLink
          component={Link}
          href='/contact-us'
          variant='outlined'
          color='secondary'
          size='small'
          className={router.pathname === '/contact-us' && 'active'}
          sx={{ mr: 3 }}
        >
          <Translations text='Contact Us' />
        </HeaderLink>
        {/* <LanguageDropdown settings={settings} saveSettings={saveSettings} /> */}
        <CartDrawer />
      </Box>
    </Box>
  )
}

export default AppBarContent
