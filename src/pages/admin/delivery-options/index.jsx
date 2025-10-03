import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Typography, Tooltip, IconButton, Button } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import NewDeliveryOptionDialog from 'src/components/admin/delivery-options/NewDeliveryOptionDialog'
import EditDeliveryOptionDialog from 'src/components/admin/delivery-options/EditDeliveryOptionDialog'
import DeleteDeliveryOptionDialog from 'src/components/admin/delivery-options/DeleteDeliveryOptionDialog'
import Http from 'src/services/Http'

const DeliveryOptions = () => {
  const [search, setSearch] = useState('')
  const [deliveryOptions, setDeliveryOptions] = useState([])
  const [deliveryOption, setDeliveryOption] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewDeliveryOption, setIsNewDeliveryOption] = useState(false)
  const [isEditDeliveryOption, setIsEditDeliveryOption] = useState(false)
  const [isDeleteDeliveryOption, setIsDeleteDeliveryOption] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 2,
      field: 'name',
      headerName: 'Name',
      renderCell: ({ row }) => (
        <Box sx={{ width: '100%' }}>
          <Typography>{row.enName}</Typography>
          <Typography sx={{ direction: 'rtl' }}>{row.irName}</Typography>
        </Box>
      )
    },
    {
      flex: 3,
      field: 'description',
      headerName: 'Description',
      renderCell: ({ row }) => (
        <Box sx={{ width: '100%' }}>
          <Typography
            sx={{
              whiteSpace: 'normal',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              direction: 'ltr',
              mb: 1
            }}
          >
            {row.enDescription}
          </Typography>
          <Typography
            sx={{
              whiteSpace: 'normal',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              direction: 'rtl',
              mb: 1
            }}
          >
            {row.irDescription}
          </Typography>
        </Box>
      )
    },
    {
      flex: 1,
      field: 'price',
      headerName: 'Price',
      renderCell: ({ row }) => (row.price === 0 ? 'Free' : `${row.price} $`)
    },
    {
      flex: 1,
      maxWidth: 110,
      field: 'action',
      sortable: false,
      headerName: 'Action',
      renderCell: ({ row }) => (
        <Box>
          <Tooltip title='Edit' arrow>
            <IconButton size='small' color='success' onClick={ev => handleEditDeliveryOption(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteDeliveryOption(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchDeliveryOptions()
  }, [isGetData, search])

  const fetchDeliveryOptions = async () => {
    const { data } = await Http.get('/admin/delivery-options', {
      params: {
        search
      }
    })
    setDeliveryOptions(data)
  }

  const handleEditDeliveryOption = (ev, deliveryOption) => {
    ev.stopPropagation()
    setDeliveryOption(deliveryOption)
    setIsEditDeliveryOption(true)
  }

  const handleDeleteDeliveryOption = (ev, deliveryOption) => {
    ev.stopPropagation()
    setDeliveryOption(deliveryOption)
    setIsDeleteDeliveryOption(true)
  }

  const handleSuccess = () => setIsGetData(isGetData => !isGetData)

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Delivery Option Management</Typography>}
        action={
          <Box>
            <TextField
              size='small'
              placeholder='Search…'
              value={search}
              onChange={ev => setSearch(ev.target.value)}
              InputProps={{
                startAdornment: (
                  <Box sx={{ mr: 2, display: 'flex' }}>
                    <Icon fontSize='1.25rem' icon='tabler:search' />
                  </Box>
                ),
                endAdornment: (
                  <IconButton size='small' title='Clear' aria-label='Clear' onClick={() => setSearch('')}>
                    <Icon fontSize='1.25rem' icon='tabler:x' />
                  </IconButton>
                )
              }}
            />
            <Button size='medium' variant='contained' sx={{ ml: 4 }} onClick={() => setIsNewDeliveryOption(true)}>
              New Delivery Option
            </Button>
          </Box>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        rowHeight={80}
        getRowId={row => row._id}
        rows={deliveryOptions}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewDeliveryOptionDialog
        open={isNewDeliveryOption}
        onSuccess={handleSuccess}
        onClose={() => setIsNewDeliveryOption(false)}
      />
      <EditDeliveryOptionDialog
        open={isEditDeliveryOption}
        deliveryOption={deliveryOption}
        onSuccess={handleSuccess}
        onClose={() => setIsEditDeliveryOption(false)}
      />
      <DeleteDeliveryOptionDialog
        open={isDeleteDeliveryOption}
        deliveryOption={deliveryOption}
        onSuccess={handleSuccess}
        onClose={() => setIsDeleteDeliveryOption(false)}
      />
    </Card>
  )
}

DeliveryOptions.getLayout = page => <AdminLayout>{page}</AdminLayout>
DeliveryOptions.authGuard = true

export default DeliveryOptions
