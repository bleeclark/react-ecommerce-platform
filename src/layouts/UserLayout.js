import { useState, useEffect } from 'react'
import useMediaQuery from '@mui/material/useMediaQuery'
import Layout from 'src/@core/layouts/Layout'
import VerticalAppBarContent from './components/vertical/UserAppBarContent'
import HorizontalAppBarContent from './components/horizontal/AppBarContent'
import { useSettings } from 'src/@core/hooks/useSettings'
import Http from 'src/services/Http'
import { useTranslation } from 'react-i18next'

const UserLayout = ({ children, contentHeightFixed }) => {
  const { settings, saveSettings } = useSettings()
  const { t } = useTranslation();
  const hidden = useMediaQuery(theme => theme.breakpoints.down('md'))
  if (hidden) {
    settings.layout = 'vertical'
  } else {
    settings.layout = 'horizontal'
  }

  useEffect(() => {
    saveSettings({ ...settings, direction: 'rtl', role: 'user' })
  }, [])

  const [navItems, setNavItems] = useState([])

  useEffect(() => {
    fetchHeaderItems()
  }, [])

  const fetchHeaderItems = async () => {
    const { data } = await Http.get('/home/headers')
    const items = []
    for (let item of data) {
      items.push({
        enTitle: item.enName,
        irTitle: item.irName,
        path: `/products/${item._id}`,
        icon: 'pepicons-pop:circle'
      })
    }
    setNavItems(items)
  }

  return (
    <Layout
      hidden={hidden}
      settings={settings}
      saveSettings={saveSettings}
      contentHeightFixed={contentHeightFixed}
      verticalLayoutProps={{
        navMenu: {
          navItems: navItems.concat([{
            enTitle: t('Contact Us'),
            irTitle: t('Contact Us'),
            path: `/contact-us`,
            icon: 'pepicons-pop:circle'
          }])
        },
        appBar: {
          content: props => (
            <VerticalAppBarContent
              hidden={hidden}
              settings={settings}
              saveSettings={saveSettings}
              toggleNavVisibility={props.toggleNavVisibility}
            />
          )
        }
      }}
      {...(settings.layout === 'horizontal' && {
        horizontalLayoutProps: {
          navMenu: {
            navItems: navItems
          },
          appBar: {
            content: () => (
              <HorizontalAppBarContent navItems={navItems} settings={settings} saveSettings={saveSettings} />
            )
          }
        }
      })}
    >
      {children}
    </Layout>
  )
}

export default UserLayout
