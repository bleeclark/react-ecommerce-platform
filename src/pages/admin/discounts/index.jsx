import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Typography, Tooltip, IconButton, Chip, Button } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import NewDiscountDialog from 'src/components/admin/discounts/NewDiscountDialog'

// import EditDiscountDialog from 'src/components/admin/discounts/EditDiscountDialog'
// import DeleteDiscountDialog from 'src/components/admin/discounts/DeleteDiscountDialog'
import Http from 'src/services/Http'
import moment from 'moment'
import EditDiscountDialog from 'src/components/admin/discounts/EditDiscountDialog'
import DeleteDiscountDialog from 'src/components/admin/discounts/DeleteDiscountDialog'

const Discounts = () => {
  const [search, setSearch] = useState('')
  const [discounts, setDiscounts] = useState([])
  const [discount, setDiscount] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewDiscount, setIsNewDiscount] = useState(false)
  const [isEditDiscount, setIsEditDiscount] = useState(false)
  const [isDeleteDiscount, setIsDeleteDiscount] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      field: 'code',
      headerName: 'Promo Code',
      renderCell: ({ row }) => row.code
    },
    {
      flex: 1,
      field: 'type',
      headerName: 'Discount Type',
      renderCell: ({ row }) => `${row.type.charAt(0).toUpperCase()}${row.type.slice(1)}`
    },
    {
      flex: 1,
      field: 'amount',
      headerName: 'Discount Amount',
      renderCell: ({ row }) => `${row.amount} $`
    },
    {
      flex: 1,
      field: 'minimumBasket',
      headerName: 'Minimum Basket',
      renderCell: ({ row }) => `${row.minimumBasket} $`
    },
    {
      flex: 1,
      field: 'expiredAt',
      headerName: 'Expiration Date',
      renderCell: ({ row }) => moment(row.expiredAt).format('DD/MM/YYYY HH:mm')
    },
    {
      flex: 1,
      field: 'usedCount',
      headerName: 'Successful',
      renderCell: ({ row }) => row.usedCount
    },
    {
      flex: 1,
      field: 'status',
      headerName: 'Status',
      renderCell: ({ row }) => (
        <Chip color={row.status ? 'primary' : 'error'} label={row.status ? 'Enabled' : 'Disabled'} />
      )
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
            <IconButton size='small' color='success' onClick={ev => handleEditDiscount(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteDiscount(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchDiscounts()
  }, [isGetData, search])

  const fetchDiscounts = async () => {
    const { data } = await Http.get('/admin/discounts', {
      params: {
        search
      }
    })
    setDiscounts(data)
  }

  const handleEditDiscount = (ev, discount) => {
    ev.stopPropagation()
    setDiscount(discount)
    setIsEditDiscount(true)
  }

  const handleDeleteDiscount = (ev, discount) => {
    ev.stopPropagation()
    setDiscount(discount)
    setIsDeleteDiscount(true)
  }

  const handleSuccess = () => setIsGetData(isGetData => !isGetData)

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Discount Management</Typography>}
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
                  <IconButton size='small' title='Clear' aria-label='Clear' onClick={ev => setSearch(ev.target.value)}>
                    <Icon fontSize='1.25rem' icon='tabler:x' />
                  </IconButton>
                )
              }}
            />
            <Button size='medium' variant='contained' sx={{ ml: 4 }} onClick={() => setIsNewDiscount(true)}>
              New Discount
            </Button>
          </Box>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        getRowId={row => row._id}
        rows={discounts}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewDiscountDialog open={isNewDiscount} onSuccess={handleSuccess} onClose={() => setIsNewDiscount(false)} />
      <EditDiscountDialog
        open={isEditDiscount}
        discount={discount}
        onSuccess={handleSuccess}
        onClose={() => setIsEditDiscount(false)}
      />
      <DeleteDiscountDialog
        open={isDeleteDiscount}
        discount={discount}
        onSuccess={() => handleSuccess}
        onClose={() => setIsDeleteDiscount(false)}
      />
    </Card>
  )
}

Discounts.getLayout = page => <AdminLayout>{page}</AdminLayout>
Discounts.authGuard = true

export default Discounts
