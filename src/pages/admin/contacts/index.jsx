import { useState, useEffect } from 'react'
import { Card, CardHeader, Divider, Box, TextField, Typography, Tooltip, IconButton } from '@mui/material'
import CustomChip from 'src/@core/components/mui/chip'
import { DataGrid } from '@mui/x-data-grid'
import Icon from 'src/@core/components/icon'
import AdminLayout from 'src/layouts/AdminLayout'
import ContactEmailDialog from 'src/components/admin/contacts/ContactEmailDialog'
import ContactSmsDialog from 'src/components/admin/contacts/ContactSmsDialog'
import DeleteContactDialog from 'src/components/admin/contacts/DeleteContactDialog'
import Http from 'src/services/Http'
import moment from 'moment'

const Contacts = () => {
  const [search, setSearch] = useState('')
  const [contacts, setContacts] = useState([])
  const [contact, setContact] = useState({})
  const [isEmail, setIsEmail] = useState(false)
  const [isSms, setIsSms] = useState(false)
  const [isDelete, setIsDelete] = useState(false)
  const [isGetData, setIsGetData] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      field: 'name',
      headerName: 'Name',
      renderCell: ({ row }) => `${row.firstName} ${row.lastName}`
    },
    {
      flex: 1,
      minWidth: 210,
      field: 'email',
      headerName: 'Email',
      renderCell: ({ row }) => row.email
    },
    {
      minWidth: 110,
      field: 'phone',
      headerName: 'Phone',
      renderCell: ({ row }) => row.phone
    },
    {
      minWidth: 140,
      field: 'reason',
      headerName: 'Reason',
      renderCell: ({ row }) => getReasonLabel(row.reason)
    },
    {
      flex: 4,
      field: 'message',
      headerName: 'Message',
      renderCell: ({ row }) => row.message
    },
    {
      flex: 1,
      minWidth: 130,
      field: 'createdAt',
      headerName: 'Received At',
      renderCell: ({ row }) => moment(row.createdAt).format('DD/MM/YYYY HH:mm')
    },
    {
      flex: 1,
      field: 'Status',
      minWidth: 100,
      renderCell: ({ row }) => (
        <CustomChip
          sx={{ width: '100%' }}
          label={row.status === true ? 'Read' : 'Unread'}
          size='small'
          skin='light'
          color={row.status === true ? 'success' : 'error'}
        />
      )
    },
    {
      flex: 1,
      minWidth: 155,
      field: 'action',
      headerName: 'Action',
      renderCell: ({ row }) => (
        <Box>
          {row.status ? (
            <Tooltip title='Mark as unread' arrow>
              <IconButton size='small' color='error' onClick={ev => handleUnReadMessage(ev, row)}>
                <Icon icon='mdi:eye-off' />
              </IconButton>
            </Tooltip>
          ) : (
            <Tooltip title='Mark as read' arrow>
              <IconButton size='small' color='primary' onClick={ev => handleReadMessage(ev, row)}>
                <Icon icon='mdi:eye' />
              </IconButton>
            </Tooltip>
          )}
          <Tooltip title='Send Email' arrow>
            <IconButton size='small' color='primary' onClick={ev => handleSendEmail(ev, row)}>
              <Icon icon='mdi:email' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Send SMS' arrow>
            <IconButton size='small' color='primary' onClick={ev => handleSendSms(ev, row)}>
              <Icon icon='mdi:sms' fontSize={20} />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow onClick={ev => handleRemoveMessage(ev, row)}>
            <IconButton size='small' color='error'>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchContacts()
  }, [isGetData, search])

  const fetchContacts = async () => {
    const { data } = await Http.get('/admin/contacts', {
      params: {
        search
      }
    })

    setContacts(data)
  }

  const getReasonLabel = reason => {
    switch (reason) {
      case 'help':
        return 'Help with a product'
      case 'track':
        return 'Tracking my order'
      case 'market':
        return 'Marketing'
      case 'press':
        return 'Press'
      case 'new':
        return 'New Business'
      case 'other':
        return 'Other'
      default:
        return 'Help with a product'
    }
  }

  const handleReadMessage = async (ev, row) => {
    ev.stopPropagation()
    const { data } = await Http.put(`/admin/contacts/${row._id}`, { status: true })
    if (data.status) {
      setIsGetData(isGetData => !isGetData)
    }
  }

  const handleUnReadMessage = async (ev, row) => {
    ev.stopPropagation()
    const { data } = await Http.put(`/admin/contacts/${row._id}`, { status: false })
    if (data.status) {
      setIsGetData(isGetData => !isGetData)
    }
  }

  const handleSendEmail = async (ev, row) => {
    ev.stopPropagation()
    setContact(row)
    setIsEmail(true)
  }

  const handleSendSms = async (ev, row) => {
    ev.stopPropagation()
    setContact(row)
    setIsSms(true)
  }

  const handleRemoveMessage = async (ev, row) => {
    ev.stopPropagation()
    setContact(row)
    setIsDelete(true)
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Contact Management</Typography>}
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
        rows={contacts}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <ContactEmailDialog open={isEmail} contact={contact} onClose={() => setIsEmail(false)} />
      <ContactSmsDialog open={isSms} contact={contact} onClose={() => setIsSms(false)} />
      <DeleteContactDialog
        open={isDelete}
        contact={contact}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsDelete(false)}
      />
    </Card>
  )
}

Contacts.getLayout = page => <AdminLayout>{page}</AdminLayout>
Contacts.authGuard = true

export default Contacts
