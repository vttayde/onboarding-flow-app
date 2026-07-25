import { Paper } from '@mui/material'
import type { PropsWithChildren } from 'react'

export function AppCard({ children }: PropsWithChildren) {
  return (
    <Paper
      elevation={0}
      sx={{
        width: '100%',
        maxWidth: 580,
        p: { xs: 3, sm: 5 },
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      {children}
    </Paper>
  )
}
