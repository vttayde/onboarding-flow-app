import { Box, Button, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingLayout } from '../components/OnboardingLayout'
import { StepIntro } from '../components/StepIntro'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { saveProfile, setStep } from '../store'

export function ProfilePage() {
  const profile = useAppSelector((state) => state.onboarding.profile)
  const [form, setForm] = useState(profile)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }))
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required'
    if (!/^\d+$/.test(form.age) || Number(form.age) < 1 || Number(form.age) > 120)
      nextErrors.age = 'Enter an age between 1 and 120'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Enter a valid email address'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    dispatch(saveProfile(form))
    dispatch(setStep(2))
    navigate('/onboarding/2')
  }
  return (
    <OnboardingLayout step={1}>
      <StepIntro
        step={1}
        title="Tell us about yourself"
        description="A few details to personalise your experience."
      />
      <Box component="form" onSubmit={submit}>
        <Stack spacing={2}>
          <TextField
            label="Full name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            error={!!errors.name}
            helperText={errors.name}
            required
          />
          <TextField
            label="Age"
            type="number"
            value={form.age}
            onChange={(e) => update('age', e.target.value)}
            error={!!errors.age}
            helperText={errors.age}
            required
          />
          <TextField
            label="Email address"
            type="email"
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
            required
          />
          <TextField
            label="Profile picture URL (optional)"
            value={form.picture}
            onChange={(e) => update('picture', e.target.value)}
          />
          <Button type="submit" size="large">
            Continue
          </Button>
        </Stack>
      </Box>
    </OnboardingLayout>
  )
}
