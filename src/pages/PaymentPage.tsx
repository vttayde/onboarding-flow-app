import { Box, Button, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingLayout } from '../components/OnboardingLayout'
import { StepIntro } from '../components/StepIntro'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { finish, savePayment } from '../store'

export function PaymentPage() {
  const payment = useAppSelector((state) => state.onboarding.payment)
  const [form, setForm] = useState(payment)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const update = (key: keyof typeof form, value: string) =>
    setForm((current) => ({ ...current, [key]: value }))
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, '')))
      nextErrors.cardNumber = 'Enter a 16-digit card number'
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) nextErrors.expiry = 'Use MM/YY'
    if (!/^\d{3,4}$/.test(form.cvv)) nextErrors.cvv = 'Use 3 or 4 digits'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    dispatch(savePayment(form))
    dispatch(finish())
    navigate('/onboarding/4')
  }
  return (
    <OnboardingLayout step={3}>
      <StepIntro
        step={3}
        title="Payment information"
        description="This is a demo. Your card details are stored only in local browser storage."
      />
      <Box component="form" onSubmit={submit}>
        <Stack spacing={2}>
          <TextField
            label="Card number"
            value={form.cardNumber}
            onChange={(e) => update('cardNumber', e.target.value)}
            error={!!errors.cardNumber}
            helperText={errors.cardNumber}
            inputMode="numeric"
            required
          />
          <TextField
            label="Expiry date"
            value={form.expiry}
            onChange={(e) => update('expiry', e.target.value)}
            error={!!errors.expiry}
            helperText={errors.expiry}
            placeholder="MM/YY"
            required
          />
          <TextField
            label="CVV"
            type="password"
            value={form.cvv}
            onChange={(e) => update('cvv', e.target.value)}
            error={!!errors.cvv}
            helperText={errors.cvv}
            inputMode="numeric"
            required
          />
          <Button type="submit" size="large">
            Complete onboarding
          </Button>
        </Stack>
      </Box>
    </OnboardingLayout>
  )
}
