// ** React Imports
import { useState } from 'react'

// ** Next Import
import Link from 'next/link'

// ** MUI Imports
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import Divider from '@mui/material/Divider'
import MenuItem from '@mui/material/MenuItem'
import { styled } from '@mui/material/styles'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** Hook Import
import { useSettings } from 'src/@core/hooks/useSettings'

const MenuItemWrapper = ({ children, option }) => {
  if (option.href) {
    return (
      <Box
        component={Link}
        href={option.href}
        {...option.linkProps}
        sx={{
          px: 4,
          py: 1.5,
          width: '100%',
          display: 'flex',
          color: 'inherit',
          alignItems: 'center',
          textDecoration: 'none'
        }}
      >
        {children}
      </Box>
    )
  } else {
    return <>{children}</>
  }
}

const HeaderLink = styled(Button)(({ theme }) => ({
  fontFamily: 'Inter !important',
  borderRadius: 50,
  minWidth: 80,
  marginRight: theme.spacing(2),
  paddingTop: 9,
  paddingBottom: 9,
  color: '#444F56',
  backgroundColor: '#fafafa',
  borderColor: '#a8aaae',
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

const OptionsMenu = props => {
  const { icon, text = '', options, menuProps, iconProps, leftAlignMenu, iconButtonProps } = props
  const [anchorEl, setAnchorEl] = useState(null)
  const { settings } = useSettings()
  const { direction } = settings

  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <>
      <HeaderLink
        variant='outlined'
        color='secondary'
        aria-haspopup='true'
        onClick={handleClick}
        size='small'
        {...iconButtonProps}
        endIcon={<Icon icon='iconamoon:arrow-down-2' />}
      >
        {text}
      </HeaderLink>
      <Menu
        keepMounted
        anchorEl={anchorEl}
        onClose={handleClose}
        open={Boolean(anchorEl)}
        {...(!leftAlignMenu && {
          anchorOrigin: { vertical: 'bottom', horizontal: direction === 'ltr' ? 'right' : 'left' },
          transformOrigin: { vertical: 'top', horizontal: direction === 'ltr' ? 'right' : 'left' }
        })}
        {...menuProps}
      >
        {options.map((option, index) => {
          if (typeof option === 'string') {
            return (
              <MenuItem key={index} onClick={handleClose}>
                {option}
              </MenuItem>
            )
          } else if ('divider' in option) {
            return option.divider && <Divider key={index} {...option.dividerProps} />
          } else {
            return (
              <MenuItem
                key={index}
                {...option.menuItemProps}
                {...(option.href && { sx: { p: 0 } })}
                onClick={e => {
                  handleClose()
                  option.menuItemProps && option.menuItemProps.onClick ? option.menuItemProps.onClick(e) : null
                }}
              >
                <MenuItemWrapper option={option}>
                  {option.icon ? option.icon : null}
                  {option.text}
                </MenuItemWrapper>
              </MenuItem>
            )
          }
        })}
      </Menu>
    </>
  )
}

export default OptionsMenu
