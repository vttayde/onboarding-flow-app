import { Alert, Box, Button, Stack, TextField, Typography } from '@mui/material'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { AppCard } from '../components/AppCard'
import { PageContainer } from '../components/PageContainer'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { login } from '../store'

const DEMO_CREDENTIALS = { username: 'user123', password: 'password123' }
export function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { loggedIn, completed, currentStep } = useAppSelector((state) => state.onboarding)
  if (loggedIn) return <Navigate to={completed ? '/home' : `/onboarding/${currentStep}`} replace />
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (username === DEMO_CREDENTIALS.username && password === DEMO_CREDENTIALS.password) {
      dispatch(login())
      navigate(`/onboarding/${currentStep}`)
      return
    }
    setError('Invalid username or password.')
  }
  return (
    <PageContainer>
      <AppCard>
        <Typography variant="overline" color="secondary" fontWeight={700}>
          Welcome back
        </Typography>
        <Typography variant="h4" gutterBottom>
          Sign in to continue
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Your onboarding progress is stored in this browser.
        </Typography>
        <Box component="form" onSubmit={submit}>
          <Stack spacing={2}>
            <TextField
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            {error && <Alert severity="error">{error}</Alert>}
            <Button type="submit" size="large">
              Sign in
            </Button>
            <Typography variant="caption" textAlign="center">
              Demo credentials: user123 / password123
            </Typography>
          </Stack>
        </Box>
      </AppCard>
    </PageContainer>
  )
}
