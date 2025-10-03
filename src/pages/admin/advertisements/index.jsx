import { useState, useEffect } from 'react'
import AdminLayout from 'src/layouts/AdminLayout'
import { Card, CardHeader, Divider, Typography, Button, Box, Tooltip, IconButton } from '@mui/material'
import Icon from 'src/@core/components/icon'
import { DataGrid } from '@mui/x-data-grid'
import NewAdvertiseImageDialog from 'src/components/admin/advertise-images/NewAdvertiseImageDialog'
import EditAdvertiseImageDialog from 'src/components/admin/advertise-images/EditAdvertiseImageDialog'
import DeleteAdvertiseImageDialog from 'src/components/admin/advertise-images/DeleteAdvertiseImageDialog'
import Http from 'src/services/Http'

const AdvertiseImages = () => {
  const [advertisImages, setAdvertiseImages] = useState([])
  const [advertiseImage, setAdvertiseImage] = useState({})
  const [isGetData, setIsGetData] = useState(false)
  const [isNewAdvertiseImage, setIsNewAdvertiseImage] = useState(false)
  const [isEditAdvertiseImage, setIsEditAdvertiseImage] = useState(false)
  const [isDeleteAdvertiseImage, setIsDeleteAdvertiseImage] = useState(false)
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
          src={`/uploads/advertise-images/${row.image}`}
          alt={`advertise-image-${row._id}`}
          width={80}
          height={80}
          style={{ objectFit: 'cover' }}
        />
      )
    },
    {
      flex: 1,
      field: 'url',
      headerName: 'Page URL',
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
    fetchAdvertiseImages()
  }, [isGetData])

  const fetchAdvertiseImages = async () => {
    const { data } = await Http.get('/admin/advertise-images')
    setAdvertiseImages(data)
  }

  const handleEditImage = (ev, row) => {
    ev.stopPropagation()
    setAdvertiseImage(row)
    setIsEditAdvertiseImage(true)
  }

  const handleDeleteImage = (ev, row) => {
    ev.stopPropagation();
    setAdvertiseImage(row)
    setIsDeleteAdvertiseImage(true);
  }

  return (
    <Card>
      <CardHeader
        title={<Typography variant='h4'>Advertise Images</Typography>}
        action={
          <Button size='medium' variant='contained' onClick={() => setIsNewAdvertiseImage(true)}>
            New Image
          </Button>
        }
      />
      <Divider />
      <DataGrid
        autoHeight
        rowHeight={80}
        getRowId={row => row._id}
        rows={advertisImages}
        columns={columns}
        pageSizeOptions={pageSizeOptions}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
      />
      <NewAdvertiseImageDialog
        open={isNewAdvertiseImage}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsNewAdvertiseImage(false)}
      />
      <EditAdvertiseImageDialog
        open={isEditAdvertiseImage}
        advertiseImage={advertiseImage}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsEditAdvertiseImage(false)}
      />
      <DeleteAdvertiseImageDialog
        open={isDeleteAdvertiseImage}
        advertiseImage={advertiseImage}
        onSuccess={() => setIsGetData(isGetData => !isGetData)}
        onClose={() => setIsDeleteAdvertiseImage(false)}
      />
    </Card>
  )
}

AdvertiseImages.getLayout = page => <AdminLayout>{page}</AdminLayout>
AdvertiseImages.authGuard = true

export default AdvertiseImages
