import { useState } from 'react'
import {
  Card,
  CardContent,
  Box,
  Chip,
  Typography,
  TextField,
  InputAdornment,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  IconButton,
  Button
} from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'
import Icon from 'src/@core/components/icon'
import { styled } from '@mui/material/styles'
import { useAuth } from 'src/hooks/useAuth'
import { toast } from 'react-toastify'
import { useTranslation } from 'react-i18next'
import Translations from 'src/layouts/components/Translations'

const FlexBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
}))

const Title = styled(Box)(({ theme }) => ({
  color: '#596369',
  fontSize: 30,
  lineHeight: 1.2,
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  height: 70,
  [theme.breakpoints.down('lg')]: {
    fontSize: 25,
    height: 60
  }
}))

const EllipsisBox = styled(Box)({
  overflow: 'hidden',
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  height: 70
})

const MuiAccordion = styled(Accordion)(({ theme }) => ({
  margin: 0,
  borderRadius: '0 !important',
  boxShadow: 'none !important',
  border:
    theme.palette.mode === 'light' ? `1px solid ${theme.palette.grey[300]}` : `1px solid ${theme.palette.divider}`,
  '&:not(:last-of-type), &:last-child .MuiAccordionSummary-root:not(.Mui-expanded)': {
    borderBottom: 0
  },
  '&:before': {
    display: 'none'
  },
  '&.Mui-expanded': {
    margin: 'auto'
  },
  '&:first-of-type': {
    '& .MuiButtonBase-root': {
      borderTopLeftRadius: 0,
      borderTopRightRadius: 0
    }
  },
  '&:last-of-type': {
    '& .MuiAccordionSummary-root:not(.Mui-expanded)': {
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0
    }
  }
}))

const MuiAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
  marginBottom: -1,
  padding: theme.spacing(0, 4),
  minHeight: theme.spacing(12),
  transition: 'min-height 0.15s ease-in-out',
  backgroundColor: theme.palette.action[theme.palette.mode === 'light' ? 'hover' : 'selected'],
  borderBottom:
    theme.palette.mode === 'light' ? `1px solid ${theme.palette.grey[300]}` : `1px solid ${theme.palette.divider}`,
  '&.Mui-expanded': {
    minHeight: theme.spacing(12)
  },
  '& .MuiAccordionSummary-content': {
    alignItems: 'center',
    '&.Mui-expanded': {
      margin: '13px 0'
    }
  },
  '& .MuiTypography-root': {
    fontWeight: 400
  },
  '& .MuiAccordionSummary-expandIconWrapper': {
    color: theme.palette.text.secondary
  }
}))

const MuiAccordionDetails = styled(AccordionDetails)(({ theme }) => ({
  padding: `${theme.spacing(4)} !important`
}))

const DiscountChip = ({ discount, direction }) => {
  return (
    <CustomChip
      skin='light'
      color='primary'
      label={
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon icon='mdi:tag' />
          {direction === 'ltr' ? (
            <Box component='span' sx={{ ml: 2 }}>
              Save {discount.amount}
              {discount.type == 'percentage' ? ' %' : ' $'} when you spend {discount.minimumBasket} ${' '}
              <strong>{discount.code}</strong>
            </Box>
          ) : (
            <Box component='span' sx={{ ml: 2 }}>
              وفر {discount.amount}$ عندما تنفق {discount.minimumBasket} $، {discount.code}
            </Box>
          )}
        </Box>
      }
      sx={{
        width: '100%',
        my: 1.5,
        backgroundColor: '#eaf5f6',
        color: '#004F71',
        borderRadius: 1,
        fontSize: 15,
        py: 5
      }}
    />
  )
}

const ProductCard = ({ product, discount, direction }) => {
  const { i18n } = useTranslation()
  const { cartProducts, setCartProducts } = useAuth()
  const [sizeIdx, setSizeIdx] = useState(0)
  const sizes = product.sizes.filter(size => size.quantity > 0)
  const [qty, setQty] = useState(1)
  const [expanded, setExpanded] = useState('')

  const getDiscountedPercent = () => {
    let size = sizes[sizeIdx]

    return Math.ceil(((size.sellPrice - size.discountedPrice) / size.sellPrice) * 100)
  }

  const handleChangeAccordion = panel => (ev, isExpanded) => {
    setExpanded(isExpanded ? panel : false)
  }

  const handleAddToCard = () => {
    if (qty) {
      const id = product._id
      const size = sizes[sizeIdx].size
      const idx = cartProducts.findIndex(product => product._id === id && product.size === size)
      if (idx !== -1) {
        const products = cartProducts.map((product, idx) => {
          if (product._id === id && product.size === size) {
            return {
              ...product,
              qtry: product.qty + qty
            }
          }

          return product
        })

        localStorage.setItem('cartProducts', JSON.stringify(products))
        setCartProducts(products)
      } else {
        const products = [...cartProducts, { ...product, size: size, qty: qty }]
        localStorage.setItem('cartProducts', JSON.stringify(products))
        setCartProducts(products)
      }
      setSizeIdx(0)
      setQty(1)
      toast.success('Successfully added.')
    } else {
      toast.error('Please choose a quantity.')
    }
  }

  return (
    <Card
      sx={{ borderRadius: 0, backgroundColor: 'transparent', border: '1px solid #7D9FAD', mb: 4, boxShadow: 'none' }}
    >
      <CardContent>
        <Box sx={{ mb: 3 }}>
          {product.brand && <Box component='img' src={`/uploads/brands/${product.brand.image}`} sx={{ height: 20 }} />}
          <Title variant='h3'>{i18n.language === 'en' ? product.enName : product.irName}</Title>
        </Box>
        <EllipsisBox sx={{ mb: 3 }}>
          <Typography sx={{ color: '#677076', wordWrap: 'pre-line', fontSize: 15 }}>
            {i18n.language === 'en' ? product.enDescription : product.irDescription}
          </Typography>
        </EllipsisBox>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          {sizes[sizeIdx].discountedPrice > 0 && (
            <Box>
              <CustomChip
                label={`${getDiscountedPercent()}%`}
                sx={{
                  borderRadius: 0,
                  fontSize: 16,
                  mr: 4,
                  py: 2,
                  color: '#FF7676',
                  background: '#FFF1F1'
                }}
              />
              <Typography
                sx={{
                  textDecoration: 'line-through',
                  fontSize: 16,
                  color: '#38434C'
                }}
              >
                {sizes[sizeIdx].sellPrice.toFixed(2)} $
              </Typography>
            </Box>
          )}
          <Typography variant='h2' sx={{ fontSize: 20, fontWeight: 500, color: '#38434C' }}>
            {sizes[sizeIdx].discountedPrice > 0
              ? sizes[sizeIdx].discountedPrice.toFixed(2)
              : sizes[sizeIdx].sellPrice.toFixed(2)}{' '}
            $
          </Typography>
        </Box>
        {discount && (
          <FlexBox sx={{ mb: 2 }}>
            <DiscountChip discount={discount} direction={direction} />
          </FlexBox>
        )}
        <FlexBox sx={{ mb: 3 }}>
          <TextField
            size='small'
            sx={{
              maxWidth: 115,
              '& .MuiInputBase-root': {
                px: 0,
                overflow: 'hidden',
                textAlign: 'center',
                borderRadius: 0,
                background: '#E5EFF6'
              },
              '& .MuiInputBase-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(0, 0, 0, 0.23)',
                borderWidth: 1
              },
              '& .MuiInputBase-input': {
                textAlign: 'center'
              },
              '&:focus': {
                border: 'none'
              },
              mr: 4
            }}
            value={qty}
            onChange={ev => setQty(ev.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <IconButton
                    sx={{ borderRadius: 0, borderLeft: '1px solid #2f2b3d33', background: '#fff' }}
                    onClick={() => setQty(qty => qty + 1)}
                  >
                    <Icon icon='mdi:plus' />
                  </IconButton>
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position='end'>
                  <IconButton
                    sx={{ borderRadius: 0, borderRight: '1px solid #2f2b3d33', background: '#fff' }}
                    onClick={() => setQty(qty => (qty > 1 ? qty - 1 : qty))}
                  >
                    <Icon icon='mdi:minus' />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
          <Box sx={{ display: 'flex', gap: 2 }}>
            {sizes.map((size, idx) => (
              <Chip
                key={idx}
                skin='light'
                label={size.size}
                className={idx === sizeIdx ? 'active' : ''}
                sx={{
                  borderRadius: 0,
                  py: 4.3,
                  color: '#9AA3A9',
                  backgroundColor: '#E5EFF6',
                  border: '1px solid #AAB7C2',
                  '&.active': {
                    color: '#38434C',
                    backgroundColor: '#EFF7FF',
                    border: '1px solid #000'
                  }
                }}
                onClick={() => setSizeIdx(idx)}
              />
            ))}
          </Box>
        </FlexBox>
        <Button
          color='primary'
          variant='contained'
          startIcon={<Icon icon='mdi:cart' />}
          sx={{
            width: '100%',
            mb: 1,
            backgroundColor: '#004F71',
            borderRadius: 0,
            '&:hover': {
              backgroundColor: '#023e58'
            }
          }}
          onClick={handleAddToCard}
        >
          <Translations text='Add to cart' sx={{ textTransform: 'uppercase' }} />
        </Button>
        <Box>
          <MuiAccordion
            sx={{
              backgroundColor: 'transparent',
              border: 'none'
            }}
            expanded={expanded === 'description'}
            onChange={handleChangeAccordion('description')}
          >
            <MuiAccordionSummary
              sx={{
                pl: 0,
                backgroundColor: 'transparent',
                borderBottom: theme => `1px solid ${theme.palette.divider} !important`,
                color: '#576067',
                fontSize: 14
              }}
            >
              <Translations text='How to use' sx={{ textTransform: 'uppercase' }} />
            </MuiAccordionSummary>
            <MuiAccordionDetails>
              <Typography sx={{ whiteSpace: 'pre-line' }}>
                {i18n.language === 'en' ? product.enHowtouse : product.irHowtouse}
              </Typography>
            </MuiAccordionDetails>
          </MuiAccordion>
          <MuiAccordion
            sx={{
              backgroundColor: 'transparent',
              border: 'none'
            }}
            expanded={expanded === 'ingredient'}
            onChange={handleChangeAccordion('ingredient')}
          >
            <MuiAccordionSummary
              sx={{
                backgroundColor: 'transparent',
                borderBottom: theme => `1px solid ${theme.palette.divider} !important`,
                pl: 0,
                color: '#576067',
                fontSize: 14
              }}
            >
              <Translations text='Ingredients' sx={{ textTransform: 'uppercase' }} />
            </MuiAccordionSummary>
            <MuiAccordionDetails>
              <Typography sx={{ whiteSpace: 'pre-line' }}>
                {i18n.language === 'en' ? product.enIngredient : product.irIngredient}
              </Typography>
            </MuiAccordionDetails>
          </MuiAccordion>
        </Box>
      </CardContent>
    </Card>
  )
}

export default ProductCard
