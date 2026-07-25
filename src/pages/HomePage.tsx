import { Avatar, Button, Stack, Typography } from '@mui/material'
import { Navigate } from 'react-router-dom'
import { AppCard } from '../components/AppCard'
import { PageContainer } from '../components/PageContainer'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { logout } from '../store'

export function HomePage() {
  const { loggedIn, completed, currentStep, profile } = useAppSelector((state) => state.onboarding)
  const dispatch = useAppDispatch()
  if (!loggedIn) return <Navigate to="/login" replace />
  if (!completed) return <Navigate to={`/onboarding/${currentStep}`} replace />
  return (
    <PageContainer>
      <AppCard>
        <Stack spacing={2} alignItems="center" textAlign="center">
          <Avatar
            src={profile.picture}
            alt={profile.name}
            sx={{ width: 80, height: 80, bgcolor: 'primary.light', fontSize: 30 }}
          >
            {profile.name.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="overline" color="secondary" fontWeight={700}>
            Welcome home
          </Typography>
          <Typography variant="h4">Hi, {profile.name || 'there'}!</Typography>
          <Typography color="text.secondary">
            You’ve completed your onboarding and everything is ready to go.
          </Typography>
          <Button variant="outlined" onClick={() => dispatch(logout())}>
            Sign out
          </Button>
        </Stack>
      </AppCard>
    </PageContainer>
  )
}
