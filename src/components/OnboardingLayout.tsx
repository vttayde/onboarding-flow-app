import { Box, Button, Container, Paper, Step, StepLabel, Stepper, Typography } from '@mui/material'
import type { PropsWithChildren } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { logout, setStep } from '../store'

const labels = ['Profile', 'Songs', 'Payment', 'Complete']
export function OnboardingLayout({ children, step }: PropsWithChildren<{ step: number }>) {
  const { loggedIn, completed } = useAppSelector((state) => state.onboarding)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  if (!loggedIn) return <Navigate to="/login" replace />
  if (completed) return <Navigate to="/home" replace />
  const goBack = () => {
    dispatch(setStep(step - 1))
    navigate(`/onboarding/${step - 1}`)
  }
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        py: { xs: 2, sm: 4 },
        background: 'linear-gradient(145deg, #f9fbf7 0%, #edf5ee 100%)',
      }}
    >
      <Container maxWidth="sm">
        <Box
          component="header"
          sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}
        >
          <Typography variant="h6" fontWeight={800}>
            Onboard
            <Typography component="span" color="secondary">
              .
            </Typography>
          </Typography>
          <Button
            variant="text"
            onClick={() => {
              dispatch(logout())
              navigate('/login')
            }}
          >
            Sign out
          </Button>
        </Box>
        <Stepper activeStep={step - 1} alternativeLabel sx={{ mb: 4, px: { xs: 0, sm: 2 } }}>
          {labels.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        <Paper
          elevation={0}
          sx={{ p: { xs: 3, sm: 5 }, border: '1px solid', borderColor: 'divider' }}
        >
          {children}
        </Paper>
        {step > 1 && (
          <Button variant="text" sx={{ mt: 2 }} onClick={goBack}>
            ← Back
          </Button>
        )}
      </Container>
    </Box>
  )
}
