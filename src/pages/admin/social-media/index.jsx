import { useState, useEffect } from 'react'
import AdminLayout from 'src/layouts/AdminLayout'
import { Card, CardHeader, Divider, Typography, Button, Box, IconButton, Tooltip } from '@mui/material'
import Icon from 'src/@core/components/icon'
import { DataGrid } from '@mui/x-data-grid'
import NewSocialMediaImageDialog from 'src/components/admin/social-media-images/NewSocialMediaImageDialog'
import EditSocialMediaImageDialog from 'src/components/admin/social-media-images/EditSocialMediaImageDialog'
import DeleteSocialMediaImageDialog from 'src/components/admin/social-media-images/DeleteSocialMediaImageDialog'
import Http from 'src/services/Http'

const SocialMediaImages = () => {
  const [socialMediaImages, setSocialMediaImages] = useState([])
  const [socialMediaImage, setSocialMediaImage] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewSocialMediaImage, setIsNewSocialMediaImage] = useState(false)
  const [isEditSocialMediaImage, setIsEditSocialMediaImage] = useState(false)
  const [isDeleteSocialMediaImage, setIsDeleteSocialMediaImage] = useState(false)
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const pageSizeOptions = [10, 20, 50]

  const columns = [
    {
      flex: 1,
      maxWidth: 110,
      field: 'image',
      headerName: 'Image',
      sortable: false,
      renderCell: ({ row }) => (
        <img
          src={`/uploads/social-media-images/${row.image}`}
          alt={`advertise-image-${row._id}`}
          height={80}
          width={80}
          style={{ objectFit: 'cover' }}
        />
      )
    },
    {
      flex: 1,
      field: 'url',
      headerName: 'Page URL',
      sortable: false,
      renderCell: ({ row }) => row.url
    },
    {
      flex: 1,
      maxWidth: 110,
      headerName: 'Action',
      renderCell: ({ row }) => (
        <Box>
          <Tooltip title='Edit' arrow>
            <IconButton size='small' color='success' onClick={ev => handleEditImage(ev, row)}>
              <Icon icon='mdi:edit' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete' arrow>
            <IconButton size='small' color='error' onClick={ev => handleDeleteImage(ev, row)}>
              <Icon icon='mdi:trash' />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]

  useEffect(() => {
    fetchSocialMediaImages()
  }, [isGetData])

  const fetchSocialMediaImages = async () => {
    const { data } = await Http.get('/admin/social-media-images')
    setSocialMediaImages(data)
  }

  const handleEditImage = (ev, row) => {
    ev.stopPropagation()
    setSocialMediaImage(row)
    setIsEditSocialMediaImage(true)
  }

  const handleDeleteImage = (ev, row) => {
    ev.stopPropagation()
    setSocialMediaImage(row)
    setIsDeleteSocialMediaImage(true)
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Social Media Images</Typography>}
        action={
          <Button size='medium' variant='contained' onClick={() => setIsNewSocialMediaImage(true)}>
            New Image
          </Button>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        rowHeight={80}
        getRowId={row => row._id}
        rows={socialMediaImages}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewSocialMediaImageDialog
        open={isNewSocialMediaImage}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsNewSocialMediaImage(false)}
      />
      <EditSocialMediaImageDialog
        open={isEditSocialMediaImage}
        socialMediaImage={socialMediaImage}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsEditSocialMediaImage(false)}
      />
      <DeleteSocialMediaImageDialog
        open={isDeleteSocialMediaImage}
        socialMediaImage={socialMediaImage}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsDeleteSocialMediaImage(false)}
      />
    </Card>
  )
}

SocialMediaImages.getLayout = page => <AdminLayout>{page}</AdminLayout>
SocialMediaImages.authGuard = true

export default SocialMediaImages
