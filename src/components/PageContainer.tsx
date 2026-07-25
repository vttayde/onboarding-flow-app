import { Box } from '@mui/material'
import type { PropsWithChildren } from 'react'

export function PageContainer({ children }: PropsWithChildren) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        px: 2,
        py: 4,
        background: 'radial-gradient(circle at 10% 20%, #d9ead8, transparent 30%), #f4f7f2',
      }}
    >
      {children}
    </Box>
  )
}
