import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Typography, Tooltip, IconButton, Button } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import NewBrandDialog from 'src/components/admin/brands/NewBrandDialog'
import EditBrandDialog from 'src/components/admin/brands/EditBrandDialog'
import DeleteBrandDialog from 'src/components/admin/brands/DeleteBrandDialog'
import Http from 'src/services/Http'

const Brands = () => {
  const [search, setSearch] = useState('')
  const [brands, setBrands] = useState([])
  const [brand, setBrand] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewBrand, setIsNewBrand] = useState(false)
  const [isEditBrand, setIsEditBrand] = useState(false)
  const [isDeleteBrand, setIsDeleteBrand] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      field: 'logo',
      sortable: false,
      headerName: 'Logo',
      renderCell: ({ row }) => (
        <img
          src={`/uploads/brands/${row.image}`}
          alt='brand'
          width={200}
          height={30}
          style={{ objectFit: 'contain' }}
        />
      )
    },
    {
      flex: 1,
      field: 'name',
      headerName: 'Name',
      renderCell: ({ row }) => row.name
    },
    {
      flex: 1,
      field: 'url',
      headerName: 'Website',
      renderCell: ({ row }) => row.url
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
            <IconButton size='small' color='success' onClick={ev => handleEditBrand(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteBrand(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchBrands()
  }, [isGetData, search])

  const fetchBrands = async () => {
    const { data } = await Http.get('/admin/brands', {
      params: {
        search
      }
    })
    setBrands(data)
  }

  const handleEditBrand = (ev, brand) => {
    ev.stopPropagation()
    setBrand(brand)
    setIsEditBrand(true)
  }

  const handleDeleteBrand = (ev, brand) => {
    ev.stopPropagation()
    setBrand(brand)
    setIsDeleteBrand(true)
  }

  const handleSuccess = () => {
    setIsGetData(isGetData => !isGetData)
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Brand Management</Typography>}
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
            <Button size='medium' variant='contained' sx={{ ml: 4 }} onClick={() => setIsNewBrand(true)}>
              New Brand
            </Button>
          </Box>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        getRowId={row => row._id}
        rows={brands}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewBrandDialog open={isNewBrand} onSuccess={handleSuccess} onClose={() => setIsNewBrand(false)} />
      <EditBrandDialog
        open={isEditBrand}
        brand={brand}
        onSuccess={handleSuccess}
        onClose={() => setIsEditBrand(false)}
      />
      <DeleteBrandDialog
        open={isDeleteBrand}
        brand={brand}
        onSuccess={handleSuccess}
        onClose={() => setIsDeleteBrand(false)}
      />
    </Card>
  )
}

Brands.getLayout = page => <AdminLayout>{page}</AdminLayout>
Brands.authGuard = true

export default Brands
