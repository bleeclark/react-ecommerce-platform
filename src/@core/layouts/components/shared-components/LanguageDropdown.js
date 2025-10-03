import { useEffect } from 'react'
import { Box } from '@mui/material'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'
import OptionsMenu from 'src/@core/components/option-menu'

const LanguageDropdown = ({ settings, saveSettings }) => {
  const { i18n } = useTranslation()

  const handleLangItemClick = lang => {
    i18n.changeLanguage(lang)
  }

  useEffect(() => {
    document.documentElement.setAttribute('lang', i18n.language)
  }, [i18n.language])

  return (
    <OptionsMenu
      iconButtonProps={{ color: 'inherit' }}
      text={<Translations text={i18n.language === 'en' ? 'English' : 'Arabic'} />}
      menuProps={{ sx: { '& .MuiMenu-paper': { mt: 4.25, minWidth: 130 } } }}
      options={[
        {
          text: (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <img
                src='/images/flags/en.png'
                alt='en'
                width={20}
                style={{
                  marginRight: settings.direction === 'ltr' && 5,
                  marginLeft: settings.direction === 'rtl' && 5
                }}
              />{' '}
              <Translations text='English' />
            </Box>
          ),
          menuItemProps: {
            sx: { py: 2 },
            selected: i18n.language === 'en',
            onClick: () => {
              handleLangItemClick('en')
              saveSettings({ ...settings, direction: 'ltr' })
            }
          }
        },
        {
          text: (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <img
                src='/images/flags/ir.png'
                alt='ir'
                width={20}
                style={{
                  marginRight: settings.direction === 'ltr' && 5,
                  marginLeft: settings.direction === 'rtl' && 5
                }}
              />{' '}
              <Translations text='Arabic' />
            </Box>
          ),
          menuItemProps: {
            sx: { py: 2 },
            selected: i18n.language === 'ir',
            onClick: () => {
              handleLangItemClick('ir')
              saveSettings({ ...settings, direction: 'rtl' })
            }
          }
        }
      ]}
    />
  )
}

export default LanguageDropdown
