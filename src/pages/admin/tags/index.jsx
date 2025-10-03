import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Typography, Tooltip, IconButton, Button } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import NewTagDialog from 'src/components/admin/tags/NewTagDialog'
import EditTagDialog from 'src/components/admin/tags/EditTagDialog'
import DeleteTagDialog from 'src/components/admin/tags/DeleteTagDialog'
import Http from 'src/services/Http'

const Tags = () => {
  const [search, setSearch] = useState('')
  const [tags, setTags] = useState([])
  const [tag, setTag] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewTag, setIsNewTag] = useState(false)
  const [isEditTag, setIsEditTag] = useState(false)
  const [isDeleteTag, setIsDeleteTag] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      field: 'enName',
      headerName: 'Name in English',
      renderCell: ({ row }) => row.enName
    },
    {
      flex: 1,
      field: 'irName',
      headerName: 'Name in arabic',
      headerClassName: 'dir-rtl-cell',
      cellClassName: 'dir-rtl-cell',
      renderCell: ({ row }) => row.irName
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
            <IconButton size='small' color='success' onClick={ev => handleEditTag(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteTag(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchTags()
  }, [isGetData, search])

  const fetchTags = async () => {
    const { data } = await Http.get('/admin/tags', {
      params: {
        search
      }
    })
    setTags(data)
  }

  const handleEditTag = (ev, tag) => {
    ev.stopPropagation()
    setTag(tag)
    setIsEditTag(true)
  }

  const handleDeleteTag = (ev, tag) => {
    ev.stopPropagation()
    setTag(tag)
    setIsDeleteTag(true)
  }

  const handleSuccess = () => setIsGetData(isGetData => !isGetData)

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Tag Management</Typography>}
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
            <Button size='medium' variant='contained' sx={{ ml: 4 }} onClick={() => setIsNewTag(true)}>
              New Tag
            </Button>
          </Box>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        getRowId={row => row._id}
        rows={tags}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewTagDialog open={isNewTag} onSuccess={handleSuccess} onClose={() => setIsNewTag(false)} />
      <EditTagDialog open={isEditTag} tag={tag} onSuccess={handleSuccess} onClose={() => setIsEditTag(false)} />
      <DeleteTagDialog open={isDeleteTag} tag={tag} onSuccess={handleSuccess} onClose={() => setIsDeleteTag(false)} />
    </Card>
  )
}

Tags.getLayout = page => <AdminLayout>{page}</AdminLayout>
Tags.authGuard = true

export default Tags
