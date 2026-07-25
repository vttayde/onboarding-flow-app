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
        background:
          'radial-gradient(circle at 8% 12%, #d8ebda 0, transparent 28%), radial-gradient(circle at 92% 88%, #f7ddc8 0, transparent 24%), #f4f7f2',
      }}
    >
      {children}
    </Box>
  )
}
