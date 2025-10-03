import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Typography, Tooltip, IconButton, Button } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import NewExchangeRateDialog from 'src/components/admin/exchange-rates/NewExchangeRateDialog'
import EditExchangeRateDialog from 'src/components/admin/exchange-rates/EditExchangeRateDialog'
import DeleteExchangeRateDialog from 'src/components/admin/exchange-rates/DeleteExchangeRateDialog'
import Http from 'src/services/Http'

const ExchangeRates = () => {
  const [search, setSearch] = useState('')
  const [exchangeRates, setExchangeRates] = useState([])
  const [exchangeRate, setExchangeRate] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewRate, setIsNewRate] = useState(false)
  const [isEditRate, setIsEditRate] = useState(false)
  const [isDeleteRate, setIsDeleteRate] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      field: 'currencyFrom',
      sortable: false,
      headerName: 'From',
      renderCell: ({ row }) => row.currencyFrom.toUpperCase()
    },
    {
      flex: 1,
      field: 'currencyTo',
      headerName: 'To',
      renderCell: ({ row }) => row.currencyTo.toUpperCase()
    },
    {
      flex: 1,
      field: 'rate',
      headerName: 'Rate',
      renderCell: ({ row }) => row.rate.toFixed(2)
    },
    {
      maxWidth: 110,
      field: 'action',
      sortable: false,
      headerName: 'Action',
      renderCell: ({ row }) => (
        <Box>
          <Tooltip title='Edit' arrow>
            <IconButton size='small' color='success' onClick={ev => handleEditRate(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteRate(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchExchangeRates()
  }, [isGetData, search])

  const fetchExchangeRates = async () => {
    const { data } = await Http.get('/admin/exchange-rates', {
      params: {
        search
      }
    })
    setExchangeRates(data)
  }

  const handleEditRate = (ev, exchangeRate) => {
    ev.stopPropagation()
    setExchangeRate(exchangeRate)
    setIsEditRate(true)
  }

  const handleDeleteRate = (ev, exchangeRate) => {
    ev.stopPropagation()
    setExchangeRate(exchangeRate)
    setIsDeleteRate(true)
  }

  const handleSuccess = () => setIsGetData(isGetData => !isGetData)

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Exchange Rate Management</Typography>}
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
            <Button size='medium' variant='contained' sx={{ ml: 4 }} onClick={() => setIsNewRate(true)}>
              New Rate
            </Button>
          </Box>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        getRowId={row => row._id}
        rows={exchangeRates}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewExchangeRateDialog open={isNewRate} onSuccess={handleSuccess} onClose={() => setIsNewRate(false)} />
      <EditExchangeRateDialog
        open={isEditRate}
        exchangeRate={exchangeRate}
        onSuccess={handleSuccess}
        onClose={() => setIsEditRate(false)}
      />
      <DeleteExchangeRateDialog
        open={isDeleteRate}
        exchangeRate={exchangeRate}
        onSuccess={handleSuccess}
        onClose={() => setIsDeleteRate(false)}
      />
    </Card>
  )
}

ExchangeRates.getLayout = page => <AdminLayout>{page}</AdminLayout>
ExchangeRates.authGuard = true

export default ExchangeRates
