import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Tooltip, Typography, IconButton } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import Http from 'src/services/Http'
import moment from 'moment'
import NewsletterEmailDialog from 'src/components/admin/newsletters/NewsletterEmailDialog'
import DeleteNewsletterDialog from 'src/components/admin/newsletters/DeleteNewsletterDialog'

const Newsletters = () => {
  const [search, setSearch] = useState('')
  const [newsletters, setNewsletters] = useState([])
  const [newsletter, setNewsletter] = useState({})
  const [isEmail, setIsEmail] = useState(false)
  const [isDelete, setIsDelete] = useState(false)
  const [isGetData, setIsGetData] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      field: 'email',
      headerName: 'Email',
      renderCell: ({ row }) => row.email
    },
    {
      flex: 1,
      field: 'requestedAt',
      headerName: 'Requested At',
      renderCell: ({ row }) => moment(row.createdAt).format('DD/MM/YYYY HH:mm:ss')
    },
    {
      flex: 1,
      maxWidth: 150,
      field: 'action',
      headerName: 'Action',
      renderCell: ({ row }) => (
        <Box>
          <Tooltip title='Send Email' arrow>
            <IconButton size='small' color='primary' onClick={ev => handleSendEmail(ev, row)}>
              <Icon icon='mdi:email' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow onClick={ev => handleRemoveNewsletter(ev, row)}>
            <IconButton size='small' color='error'>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchNewsletters()
  }, [isGetData, search])

  const fetchNewsletters = async () => {
    const { data } = await Http.get("/admin/newsletters", {
      params: {
        search
      }
    });
    setNewsletters(data);
  }

  const handleSendEmail = (ev, row) => {
    ev.stopPropagation();
    setNewsletter(row)
    setIsEmail(true)
  }

  const handleRemoveNewsletter = (ev, row) => {
    ev.stopPropagation()
    setNewsletter(row)
    setIsDelete(true)
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Newsletter Management</Typography>}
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
        rows={newsletters}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewsletterEmailDialog
        open={isEmail}
        newsletter={newsletter}
        onClose={() => setIsEmail(false)}
      />
      <DeleteNewsletterDialog
        open={isDelete}
        newsletter={newsletter}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsDelete(false)}
      />
    </Card>
  )
}

Newsletters.getLayout = page => <AdminLayout>{page}</AdminLayout>
Newsletters.authGuard = true

export default Newsletters
