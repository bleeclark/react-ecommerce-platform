import { useState, useEffect } from 'react'
import AdminLayout from 'src/layouts/AdminLayout'
import { Card, CardHeader, Divider, Typography, Button, Box, IconButton, Tooltip } from '@mui/material'
import Icon from 'src/@core/components/icon'
import { DataGrid } from '@mui/x-data-grid'
import NewSocialLinkDialog from 'src/components/admin/social-links/NewSocialLinkDialog'
import EditSocialLinkDialog from 'src/components/admin/social-links/EditSocialLinkDialog'
import DeleteSocialLinkDialog from 'src/components/admin/social-links/DeleteSocialLinkDialog'
import Http from 'src/services/Http'

const SocialLinks = () => {
  const [socialLinks, setSocialLinks] = useState([])
  const [socialLink, setSocialLink] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewSocialLink, setIsNewSocialLink] = useState(false)
  const [isEditSocialLink, setIsEditSocialLink] = useState(false)
  const [isDeleteSocialLink, setIsDeleteSocialLink] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      maxWidth: 90,
      field: 'icon',
      headerName: 'Icon',
      sortable: false,
      renderCell: ({ row }) => (
        <Box
          component='img'
          src={`/uploads/social-links/${row.icon}`}
          alt={`social-icon-${row._id}`}
          sx={{ width: 60, height: 60, objectFit: 'cover' }}
        />
      )
    },
    {
      flex: 1,
      field: 'url',
      headerName: 'Social Link',
      sortable: false,
      renderCell: ({ row }) => row.url
    },
    {
      flex: 1,
      maxWidth: 110,
      field: 'action',
      headerName: 'Action',
      renderCell: ({ row }) => (
        <Box>
          <Tooltip title='Edit' arrow>
            <IconButton size='small' color='success' onClick={ev => handleEditSocialLink(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteSocialLink(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchSocialLinks()
  }, [isGetData])

  const fetchSocialLinks = async () => {
    const { data } = await Http.get('/admin/social-links')
    setSocialLinks(data)
  }

  const handleEditSocialLink = (ev, row) => {
    ev.stopPropagation()
    setSocialLink(row)
    setIsEditSocialLink(true)
  }

  const handleDeleteSocialLink = (ev, row) => {
    ev.stopPropagation()
    setSocialLink(row)
    setIsDeleteSocialLink(true)
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Social Links</Typography>}
        action={
          <Button size='medium' variant='contained' onClick={() => setIsNewSocialLink(true)}>
            New Social Link
          </Button>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        rowHeight={80}
        getRowId={row => row._id}
        rows={socialLinks}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewSocialLinkDialog
        open={isNewSocialLink}
        onSuccess={() => setIsGetData(!isGetData)}
        onClose={() => setIsNewSocialLink(false)}
      />
      <EditSocialLinkDialog
        open={isEditSocialLink}
        socialLink={socialLink}
        onSuccess={() => setIsGetData(!isGetData)}
        onClose={() => setIsEditSocialLink(false)}
      />
      <DeleteSocialLinkDialog
        open={isDeleteSocialLink}
        socialLink={socialLink}
        onSuccess={() => setIsGetData(!isGetData)}
        onClose={() => setIsDeleteSocialLink(false)}
      />
    </Card>
  )
}

SocialLinks.getLayout = page => <AdminLayout>{page}</AdminLayout>
SocialLinks.authGuard = true

export default SocialLinks
