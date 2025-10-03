import { useTranslation } from 'react-i18next'
import { Box } from '@mui/material'

const Translations = ({ text, sx }) => {
  const { t } = useTranslation()

  return <Box component='span' sx={sx}>{`${t(text)}`}</Box>
}

export default Translations
