import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Typography, Tooltip, IconButton, Chip } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import Http from 'src/services/Http'
import moment from 'moment'
import OrderDetailDialog from 'src/components/admin/orders/OrderDetailDialog'
import MarkAsShippedDialog from 'src/components/admin/orders/MarkAsShippedDialog'
import MarkAsDeliveredDialog from 'src/components/admin/orders/MarkAsDeliveredDialog'

const Orders = () => {
  const [search, setSearch] = useState('')
  const [orders, setOrders] = useState([])
  const [order, setOrder] = useState({})
  const [orderId, setOrderId] = useState('')
  const [isGetData, setIsGetData] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]
  const [isDetail, setIsDetail] = useState(false)
  const [isMarkAsShipped, setIsMarkAsShipped] = useState(false)
  const [isMarkAsDelivered, setIsMarkAsDelivered] = useState(false)

  const columns = [
    {
      minWidth: 206,
      field: '_id',
      headerName: 'Order No',
      renderCell: ({ row }) => row._id
    },
    {
      minWidth: 126,
      field: 'createdAt',
      headerName: 'Created At',
      renderCell: ({ row }) => moment(row.createdAt).format('YYYY-MM-DD HH:mm')
    },
    {
      field: 'fullName',
      headerName: 'Name',
      renderCell: ({ row }) => row.firstName + ' ' + row.lastName
    },
    {
      minWidth: 200,
      field: 'email',
      headerName: 'Email',
      renderCell: ({ row }) => row.email
    },
    {
      minWidth: 110,
      field: 'discount',
      headerName: 'Discount',
      renderCell: ({ row }) =>
        row.discount && <Chip size='small' color='success' label={row.discount.code} sx={{ width: '100%' }} />
    },
    {
      field: 'paidPrice',
      headerName: 'Price Paid',
      renderCell: ({ row }) => `${row.paidPrice.toFixed(2)} $`
    },
    {
      field: 'boughtPrice',
      headerName: 'Bought Price',
      renderCell: ({ row }) => `${row.boughtPrice.toFixed(2)} $`
    },
    {
      field: 'profit',
      headerName: 'Profit',
      renderCell: ({ row }) => `${row.profit.toFixed(2)} $`
    },
    {
      minWidth: 70,
      field: 'action',
      headerName: 'Action',
      renderCell: ({ row }) => (
        <Box>
          <Tooltip title='Mark as shipped' arrow>
            <IconButton size='small' color='primary' onClick={ev => handleMarkAsShipped(ev, row._id)}>
              <Icon icon='akar-icons:shipping-box-02' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Mark as delivered' arrow>
            <IconButton size='small' color='success' onClick={ev => handleMarkAsDelivered(ev, row._id)}>
              <Icon icon='iconamoon:delivery-free' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    },
    {
      minWidth: 130,
      field: 'status',
      headerName: 'Status',
      renderCell: ({ row }) => (
        <Chip
          size='small'
          color={row.status === 'pending' ? 'error' : row.status === 'shipped' ? 'warning' : 'primary'}
          label={row.status.toUpperCase()}
          sx={{ width: '100%' }}
        />
      )
    },
    {
      minWidth: 200,
      field: 'shippingMethod',
      headerName: 'Shipping Method',
      renderCell: ({ row }) => row.shippingMethod?.enName?.toUpperCase()
    },
    {
      minWidth: 110,
      field: 'paymentMethod',
      headerName: 'Payment Type',
      renderCell: ({ row }) => (
        <Chip label={row.paymentMethod.toUpperCase()} color='primary' size='small' sx={{ width: '100%' }} />
      )
    }
  ]

  useEffect(() => {
    fetchOrders()
  }, [isGetData, search])

  const fetchOrders = async () => {
    const { data } = await Http.get('/admin/orders', {
      params: {
        search
      }
    })
    setOrders(data)
  }

  const handleOrderDetail = (params, ev) => {
    setOrder(params.row)
    setIsDetail(true)
  }

  const handleMarkAsShipped = (ev, id) => {
    ev.stopPropagation()
    setOrderId(id)
    setIsMarkAsShipped(true)
  }

  const handleMarkAsDelivered = (ev, id) => {
    ev.stopPropagation()
    setOrderId(id)
    setIsMarkAsDelivered(true)
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Order Management</Typography>}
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
          </Box>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        getRowId={row => row._id}
        rows={orders}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        onRowClick={handleOrderDetail}
      />
      <OrderDetailDialog open={isDetail} order={order} onClose={() => setIsDetail(false)} />
      <MarkAsShippedDialog
        id={orderId}
        open={isMarkAsShipped}
        onComplete={() => setIsGetData(!isGetData)}
        onClose={() => setIsMarkAsShipped(false)}
      />
      <MarkAsDeliveredDialog
        id={orderId}
        open={isMarkAsDelivered}
        onComplete={() => setIsGetData(!isGetData)}
        onClose={() => setIsMarkAsDelivered(false)}
      />
    </Card>
  )
}

Orders.getLayout = page => <AdminLayout>{page}</AdminLayout>
Orders.authGuard = true

export default Orders
