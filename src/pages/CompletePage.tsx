import { CheckCircleOutline } from '@mui/icons-material'
import { Box, Button, Typography } from '@mui/material'
import { Navigate, useNavigate } from 'react-router-dom'
import { AppCard } from '../components/AppCard'
import { PageContainer } from '../components/PageContainer'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { restartOnboarding } from '../store'

export function CompletePage() {
  const { loggedIn, completed, currentStep } = useAppSelector((state) => state.onboarding)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  if (!loggedIn) return <Navigate to="/login" replace />
  if (!completed) return <Navigate to={`/onboarding/${currentStep}`} replace />
  return (
    <PageContainer>
      <AppCard>
        <Box textAlign="center">
          <CheckCircleOutline color="success" sx={{ fontSize: 64, mb: 2 }} />
          <Typography variant="overline" color="secondary" fontWeight={700}>
            All set
          </Typography>
          <Typography variant="h4" gutterBottom>
            Onboarding complete!
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Your profile has been saved. Let’s get you home.
          </Typography>
          <Button
            size="large"
            onClick={() => {
              dispatch(restartOnboarding())
              navigate('/onboarding/1')
            }}
          >
            Start again
          </Button>
        </Box>
      </AppCard>
    </PageContainer>
  )
}
