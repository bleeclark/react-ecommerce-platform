import { Box, Radio, Typography } from '@mui/material'
import Icon from 'src/@core/components/icon'
import Translations from 'src/layouts/components/Translations'
import { useTranslation } from 'react-i18next'

const ShippingRadio = ({ name, selected, data, onChange }) => {
  const { i18n, t } = useTranslation()
  const { enName, irName, enDescription, irDescription, price, _id: value } = data
  const color = 'primary'

  const renderComponent = () => {
    return (
      <Box
        onClick={() => onChange(value)}
        sx={{
          px: 4,
          py: 3,
          mb: 3,
          height: '100%',
          display: 'flex',
          borderRadius: 0,
          cursor: 'pointer',
          position: 'relative',
          alignItems: 'flex-start',
          border: theme => `1px solid ${theme.palette.divider}`,
          ...(selected === value
            ? { borderColor: `${color}.main` }
            : { '&:hover': { borderColor: theme => `rgba(${theme.palette.customColors.main}, 0.25)` } })
        }}
      >
        <Radio
          name={name}
          size='small'
          value={value}
          onChange={ev => onChange(ev.target.value)}
          checked={selected === value}
          sx={{ my: 1, ml: -2.75 }}
        />
        <Box sx={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
          <Box
            sx={{
              mb: 1,
              width: '100%',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between'
            }}
          >
            <Typography sx={{ mr: 2, color: '#444F56' }} variant='h5'>
              {i18n.language === 'en' ? enName : irName}
            </Typography>
            <Typography variant='h5'>
              <Icon icon='streamline:transfer-van' fontSize={18} />
              <Box component='span' sx={{ ml: 2, color: '#444F56' }}>
                {price === 0 ? t('Free') : `${price.toFixed(2)} $`}
              </Box>
            </Typography>
          </Box>
          <Typography variant='body2' sx={{ color: '#949EA5' }}>
            {i18n.language === 'en' ? enDescription : irDescription}
          </Typography>
        </Box>
      </Box>
    )
  }

  return data ? renderComponent() : null
}

export default ShippingRadio
