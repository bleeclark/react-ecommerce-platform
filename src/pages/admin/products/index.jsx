import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Typography, Tooltip, Chip, IconButton, Button } from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'
import { DataGrid } from '@mui/x-data-grid'
import ProductThumbnail from 'src/@core/components/mui/avatar'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import NewProductDialog from 'src/components/admin/products/NewProductDialog'
import EditProductDialog from 'src/components/admin/products/EditProductDialog'
import DeleteProductDialog from 'src/components/admin/products/DeleteProductDialog'
import Http from 'src/services/Http'

const Products = () => {
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState([])
  const [product, setProduct] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [categories, setCategories] = useState([])
  const [brands, setBrands] = useState([])
  const [tags, setTags] = useState([])
  const [isNewProduct, setIsNewProduct] = useState(false)
  const [isEditProduct, setIsEditProduct] = useState(false)
  const [isDeleteProduct, setIsDeleteProduct] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 3,
      field: 'name',
      headerName: 'Product Info',
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <ProductThumbnail
            src={row.images[0] ? `/uploads/products/${row.images[0]}` : `/images/camera.png`}
            sx={{ mr: 3, width: 65, height: 65, borderRadius: 1, backgroundColor: '#f6f6f6' }}
          />
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ direction: 'ltr', textOverflow: 'ellipsis', overflow: 'hidden' }}>
              {row.enName}
            </Typography>
            <Typography sx={{ direction: 'rtl', textOverflow: 'ellipsis', overflow: 'hidden' }}>
              {row.irName}
            </Typography>
          </Box>
        </Box>
      )
    },
    {
      flex: 1,
      field: 'category',
      headerName: 'Category',
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 1.5 }}>
          <CustomChip skin='light' color='primary' size='small' label={row.category.enName} sx={{ flex: 1 }} />
          <CustomChip
            skin='light'
            color='primary'
            size='small'
            label={row.category.irName}
            sx={{ flex: 1, direction: 'rtl' }}
          />
        </Box>
      )
    },
    {
      flex: 1,
      field: 'brand',
      headerName: 'Brand',
      renderCell: ({ row }) => (row.brand ? row.brand.name : '')
    },
    {
      field: 'tag',
      flex: 1,
      headerName: 'Tag',
      renderCell: ({ row }) =>
        row.tag && (
          <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%', gap: 1.5 }}>
            <CustomChip skin='light' color='primary' size='small' label={row.tag.enName} />
            <CustomChip skin='light' color='primary' size='small' label={row.tag.irName} sx={{ direction: 'rtl' }} />
          </Box>
        )
    },
    {
      flex: 1,
      field: 'size',
      maxWidth: 100,
      headerName: 'Size',
      renderCell: ({ row }) => (
        <Box>
          {row.sizes.map((size, idx) => (
            <Typography key={idx}>{size.size}</Typography>
          ))}
        </Box>
      )
    },
    {
      flex: 1,
      field: 'price',
      maxWidth: 90,
      headerName: 'Price',
      renderCell: ({ row }) => (
        <Box>
          {row.sizes.map((size, idx) => (
            <Typography key={idx}>{size.sellPrice} $</Typography>
          ))}
        </Box>
      )
    },
    {
      flex: 1,
      field: 'quantity',
      maxWidth: 60,
      headerName: 'Qty',
      renderCell: ({ row }) => (
        <Box>
          {row.sizes.map((size, idx) => (
            <Typography key={idx}>{size.quantity}</Typography>
          ))}
        </Box>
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
            <IconButton size='small' color='success' onClick={ev => handleEditProduct(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteProduct(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchCategories()
    fetchBrands()
    fetchTags()
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [isGetData, search])

  const fetchCategories = async () => {
    const { data } = await Http.get('/admin/categories')
    setCategories(data)
  }

  const fetchBrands = async () => {
    const { data } = await Http.get('/admin/brands')
    setBrands(data)
  }

  const fetchTags = async () => {
    const { data } = await Http.get('/admin/tags')
    setTags(data)
  }

  const fetchProducts = async () => {
    const { data } = await Http.get('/admin/products', {
      params: {
        search
      }
    })
    setProducts(data)
  }

  const handleEditProduct = (ev, product) => {
    ev.stopPropagation()
    setProduct(product)
    setIsEditProduct(true)
  }

  const handleDeleteProduct = (ev, product) => {
    ev.stopPropagation()
    setProduct(product)
    setIsDeleteProduct(true)
  }

  const handleSuccess = () => {
    setIsGetData(isGetData => !isGetData)
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Product Management</Typography>}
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
            <Button size='medium' variant='contained' sx={{ ml: 4 }} onClick={() => setIsNewProduct(true)}>
              New Products
            </Button>
          </Box>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        rowHeight={80}
        getRowId={row => row._id}
        rows={products}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewProductDialog
        open={isNewProduct}
        categories={categories}
        brands={brands}
        tags={tags}
        onSuccess={handleSuccess}
        onClose={() => setIsNewProduct(false)}
      />
      <EditProductDialog
        open={isEditProduct}
        product={product}
        categories={categories}
        brands={brands}
        tags={tags}
        onSuccess={handleSuccess}
        onClose={() => setIsEditProduct(false)}
      />
      <DeleteProductDialog
        open={isDeleteProduct}
        product={product}
        onSuccess={handleSuccess}
        onClose={() => setIsDeleteProduct(false)}
      />
    </Card>
  )
}

Products.getLayout = page => <AdminLayout>{page}</AdminLayout>
Products.authGuard = true

export default Products
