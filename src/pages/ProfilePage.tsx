import { Box, Button, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingLayout } from '../components/OnboardingLayout'
import { ProfileImageUpload } from '../components/ProfileImageUpload'
import { StepIntro } from '../components/StepIntro'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { saveProfile, setStep } from '../store'
import { isValidEmail } from '../utils/validation'

export function ProfilePage() {
  const profile = useAppSelector((state) => state.onboarding.profile)
  const [form, setForm] = useState(profile)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [imageError, setImageError] = useState('')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const update = (key: keyof typeof form, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    if (key === 'email') {
      setErrors((current) => ({
        ...current,
        email: value && !isValidEmail(value) ? 'Enter a valid email address' : '',
      }))
    }
  }
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!form.name.trim()) nextErrors.name = 'Name is required'
    if (!/^\d+$/.test(form.age) || Number(form.age) < 1 || Number(form.age) > 120)
      nextErrors.age = 'Enter an age between 1 and 120'
    if (!isValidEmail(form.email)) nextErrors.email = 'Enter a valid email address'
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
            onBlur={() =>
              setErrors((current) => ({
                ...current,
                email: isValidEmail(form.email) ? '' : 'Enter a valid email address',
              }))
            }
            error={!!errors.email}
            helperText={errors.email}
            autoComplete="email"
            required
          />
          <ProfileImageUpload
            image={form.picture}
            name={form.name}
            error={imageError}
            onChange={(picture) => update('picture', picture)}
            onError={setImageError}
          />
          <Button type="submit" size="large">
            Continue
          </Button>
        </Stack>
      </Box>
    </OnboardingLayout>
  )
}
