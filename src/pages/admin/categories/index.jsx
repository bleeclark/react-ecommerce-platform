import { useState, useEffect } from 'react'
import {
  Card,
  CardHeader,
  Divider,
  Box,
  TextField,
  Typography,
  Tooltip,
  IconButton,
  Button,
  FormControlLabel,
  Checkbox
} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import NewCategoryDialog from 'src/components/admin/categories/NewCategoryDialog'
import EditCategoryDialog from 'src/components/admin/categories/EditCategoryDialog'
import DeleteCategoryDialog from 'src/components/admin/categories/DeleteCategoryDialog'
import Http from 'src/services/Http'

const Categories = () => {
  const [search, setSearch] = useState('')
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewCategory, setIsNewCategory] = useState(false)
  const [isEditCategory, setIsEditCategory] = useState(false)
  const [isDeleteCategory, setIsDeleteCategory] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      field: 'name',
      headerName: 'Name',
      headerClassName: 'dir-rtl-cell',
      cellClassName: 'dir-rtl-cell',
      renderCell: ({ row }) => (
        <Box sx={{ flex: 1 }}>
          <Typography fontSize={15} sx={{ direction: 'ltr', mb: 3 }}>
            {row.enName}
          </Typography>
          <Typography fontSize={15}>{row.irName}</Typography>
        </Box>
      )
    },
    {
      flex: 3,
      field: 'description',
      headerName: 'Description',
      headerClassName: 'dir-rtl-cell',
      cellClassName: 'dir-rtl-cell',
      renderCell: ({ row }) => (
        <Box sx={{ flex: 1 }}>
          <Typography
            fontSize={15}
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
            fontSize={15}
            sx={{
              whiteSpace: 'normal',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              direction: 'rtl'
            }}
          >
            {row.irDescription}
          </Typography>
        </Box>
      )
    },
    {
      flex: 1,
      minWidth: 480,
      field: 'action',
      sortable: false,
      headerName: 'Action',
      renderCell: ({ row }) => (
        <Box>
          <FormControlLabel
            label='Header'
            control={<Checkbox checked={row.isHeader} onChange={ev => handleVisibleToHeader(ev, row)} />}
          />
          <FormControlLabel
            label='Footer'
            control={<Checkbox checked={row.isFooter} onChange={ev => handleVisibleToFooter(ev, row)} />}
          />
          <FormControlLabel
            label='Essential'
            control={<Checkbox checked={row.isEssential} onChange={ev => handleVisibleToEssential(ev, row)} />}
          />
          <FormControlLabel
            label='Gift'
            control={<Checkbox checked={row.isGift} onChange={ev => handleVisibleToGift(ev, row)} />}
          />
          <Tooltip title='Edit' arrow>
            <IconButton size='small' color='success' onClick={ev => handleEditCategory(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteCategory(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchCategories()
  }, [isGetData, search])

  const fetchCategories = async () => {
    const { data } = await Http.get('/admin/categories', {
      params: {
        search
      }
    })
    setCategories(data)
  }

  const handleVisibleToHeader = async (ev, category) => {
    ev.stopPropagation()
    await Http.put(`/admin/categories/${category._id}`, {
      isHeader: ev.target.checked
    })
    setIsGetData(isGetData => !isGetData)
  }

  const handleVisibleToFooter = async (ev, category) => {
    await Http.put(`/admin/categories/${category._id}`, {
      isFooter: ev.target.checked
    })
    setIsGetData(isGetData => !isGetData)
  }

  const handleVisibleToEssential = async (ev, category) => {
    ev.stopPropagation()
    await Http.put(`/admin/categories/${category._id}`, {
      isEssential: ev.target.checked
    })
    setIsGetData(isGetData => !isGetData)
  }

  const handleVisibleToGift = async (ev, category) => {
    ev.stopPropagation()
    await Http.put(`/admin/categories/${category._id}`, {
      isGift: ev.target.checked
    })
    setIsGetData(isGetData => !isGetData)
  }

  const handleEditCategory = (ev, category) => {
    ev.stopPropagation()
    setCategory(category)
    setIsEditCategory(true)
  }

  const handleDeleteCategory = (ev, category) => {
    ev.stopPropagation()
    setCategory(category)
    setIsDeleteCategory(true)
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Category Management</Typography>}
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
            <Button size='medium' variant='contained' sx={{ ml: 4 }} onClick={() => setIsNewCategory(true)}>
              New Category
            </Button>
          </Box>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        rowHeight={100}
        getRowId={row => row._id}
        rows={categories}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewCategoryDialog
        open={isNewCategory}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsNewCategory(false)}
      />
      <EditCategoryDialog
        open={isEditCategory}
        category={category}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsEditCategory(false)}
      />
      <DeleteCategoryDialog
        open={isDeleteCategory}
        category={category}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsDeleteCategory(false)}
      />
    </Card>
  )
}

Categories.getLayout = page => <AdminLayout>{page}</AdminLayout>
Categories.authGuard = true

export default Categories
