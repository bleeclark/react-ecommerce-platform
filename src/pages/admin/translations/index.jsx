import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Typography, Tooltip, IconButton, Button } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import NewTranslationDialog from 'src/components/admin/translations/NewTranslationDialog'
import EditTranslationDialog from 'src/components/admin/translations/EditTranslationDialog'
import DeleteTranslationDialog from 'src/components/admin/translations/DeleteTranslationDialog'
import Http from 'src/services/Http'

const Translations = () => {
  const [search, setSearch] = useState('')
  const [translations, setTranslations] = useState([])
  const [translation, setTranslation] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewTranslation, setIsNewTranslation] = useState(false)
  const [isEditTranslation, setIsEditTranslation] = useState(false)
  const [isDeleteTranslation, setIsDeleteTranslation] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      maxWidth: 115,
      field: 'language',
      headerName: 'Language',
      renderCell: ({ row }) => (row.language === 'en' ? 'English' : 'Arabic')
    },
    {
      flex: 1,
      field: 'key',
      headerName: 'Key',
      renderCell: ({ row }) => row.key
    },
    {
      flex: 1,
      field: 'value',
      headerName: 'Value',
      renderCell: ({ row }) => row.value
    },
    {
      flex: 1,
      field: 'action',
      maxWidth: 90,
      sortable: false,
      headerName: 'Action',
      renderCell: ({ row }) => (
        <Box>
          <Tooltip title='Edit' arrow>
            <IconButton size='small' color='success' onClick={ev => handleEditTranslation(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteTranslation(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchTranslations()
  }, [isGetData, search])

  const fetchTranslations = async () => {
    const { data } = await Http.get('/admin/translations', {
      params: {
        namespace: 'common',
        search
      }
    })

    setTranslations(data)
  }
  
  const handleEditTranslation = (ev, row) => {
    ev.stopPropagation()
    setTranslation(row);
    setIsEditTranslation(true);
  }

  const handleDeleteTranslation = (ev, row) => {
    ev.stopPropagation()
    setTranslation(row)
    setIsDeleteTranslation(true);
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Translation Management</Typography>}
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
            <Button size='medium' variant='contained' sx={{ ml: 4 }} onClick={() => setIsNewTranslation(true)}>
              New Translation
            </Button>
          </Box>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        rowHeight={50}
        getRowId={row => row._id}
        rows={translations}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewTranslationDialog
        open={isNewTranslation}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsNewTranslation(false)}
      />
      <EditTranslationDialog
        open={isEditTranslation}
        translation={translation}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsEditTranslation(false)}
      />
      <DeleteTranslationDialog
        open={isDeleteTranslation}
        translation={translation}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsDeleteTranslation(false)}
      />
    </Card>
  )
}

Translations.getLayout = page => <AdminLayout>{page}</AdminLayout>
Translations.authGuard = true

export default Translations
