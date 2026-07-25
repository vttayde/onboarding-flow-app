import { AddAPhotoOutlined, DeleteOutline } from '@mui/icons-material'
import { Avatar, Box, Button, IconButton, Stack, Typography } from '@mui/material'
import { ChangeEvent } from 'react'

const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_FILE_SIZE = 1024 * 1024

type ProfileImageUploadProps = {
  image: string
  name: string
  error?: string
  onChange: (image: string) => void
  onError: (message: string) => void
}

export function ProfileImageUpload({
  image,
  name,
  error,
  onChange,
  onError,
}: ProfileImageUploadProps) {
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      onError('Choose a PNG, JPG, or WEBP image.')
      return
    }
    if (file.size > MAX_FILE_SIZE) {
      onError('Choose an image smaller than 1 MB.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      onChange(String(reader.result))
      onError('')
    }
    reader.onerror = () => onError('The selected image could not be read.')
    reader.readAsDataURL(file)
  }

  return (
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Profile picture{' '}
        <Typography component="span" color="text.secondary">
          (optional)
        </Typography>
      </Typography>
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar src={image} alt={name} sx={{ width: 72, height: 72, bgcolor: 'primary.light' }}>
          {name.charAt(0).toUpperCase()}
        </Avatar>
        <Stack spacing={0.5} alignItems="flex-start">
          <Button component="label" variant="outlined" startIcon={<AddAPhotoOutlined />}>
            Upload photo
            <input
              hidden
              type="file"
              accept={ACCEPTED_IMAGE_TYPES.join(',')}
              onChange={handleFileChange}
            />
          </Button>
          <Typography variant="caption" color={error ? 'error' : 'text.secondary'}>
            {error || 'PNG, JPG, or WEBP · max 1 MB'}
          </Typography>
        </Stack>
        {image && (
          <IconButton
            aria-label="Remove profile picture"
            color="error"
            onClick={() => onChange('')}
          >
            <DeleteOutline />
          </IconButton>
        )}
      </Stack>
    </Box>
  )
}
