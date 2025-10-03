import { useState } from 'react'
import { Box, Menu, Button, MenuItem, FormControlLabel, Checkbox } from '@mui/material'
import Icon from 'src/@core/components/icon'

const FilterMenu = () => {
  const [anchorEl, setAnchorEl] = useState(null)

  const handleClick = event => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <Box>
      <Button
        variant='text'
        aria-controls='simple-menu'
        aria-haspopup='true'
        onClick={handleClick}
        endIcon={<Icon icon='iconamoon:arrow-down-2' />}
        sx={{ color: '#444F56' }}
      >
        FILTER BY
      </Button>
      <Menu keepMounted id='simple-menu' anchorEl={anchorEl} onClose={handleClose} open={Boolean(anchorEl)}>
        <MenuItem>
          <FormControlLabel
            label='Brands'
            sx={{ '& .MuiButtonBase-root': { p: 1 }, '& svg': { height: 22, width: 22 } }}
            control={<Checkbox />}
          />
        </MenuItem>
        <MenuItem>
          <FormControlLabel
            label='Tags'
            sx={{ '& .MuiButtonBase-root': { p: 1 }, '& svg': { height: 22, width: 22 } }}
            control={<Checkbox />}
          />
        </MenuItem>
        <MenuItem>
          <FormControlLabel
            label='Price (Low to High)'
            sx={{ '& .MuiButtonBase-root': { p: 1 }, '& svg': { height: 22, width: 22 } }}
            control={<Checkbox />}
          />
        </MenuItem>
        <MenuItem>
          <FormControlLabel
            label='Price (High to Low)'
            sx={{ '& .MuiButtonBase-root': { p: 1 }, '& svg': { height: 22, width: 22 } }}
            control={<Checkbox />}
          />
        </MenuItem>
      </Menu>
    </Box>
  )
}

export default FilterMenu
