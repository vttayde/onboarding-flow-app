import { Typography } from '@mui/material'

export function StepIntro({
  step,
  title,
  description,
}: {
  step: number
  title: string
  description: string
}) {
  return (
    <>
      <Typography variant="overline" color="secondary" fontWeight={700}>
        Step {step} of 4
      </Typography>
      <Typography variant="h4" gutterBottom>
        {title}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {description}
      </Typography>
    </>
  )
}
