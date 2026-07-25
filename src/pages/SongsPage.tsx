import { Add, DeleteOutline } from '@mui/icons-material'
import { Box, Button, IconButton, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { OnboardingLayout } from '../components/OnboardingLayout'
import { StepIntro } from '../components/StepIntro'
import { useAppDispatch, useAppSelector } from '../hooks/redux'
import { saveSongs, setStep } from '../store'

export function SongsPage() {
  const initialSongs = useAppSelector((state) => state.onboarding.songs)
  const [songs, setSongs] = useState(initialSongs)
  const [showError, setShowError] = useState(false)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const updateSong = (index: number, value: string) =>
    setSongs((current) => current.map((song, i) => (i === index ? value : song)))
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (songs.some((song) => !song.trim())) {
      setShowError(true)
      return
    }
    dispatch(saveSongs(songs))
    dispatch(setStep(3))
    navigate('/onboarding/3')
  }
  return (
    <OnboardingLayout step={2}>
      <StepIntro
        step={2}
        title="Your favourite songs"
        description="Add the tracks that make your day better."
      />
      <Box component="form" onSubmit={submit}>
        <Stack spacing={2}>
          {songs.map((song, index) => (
            <Stack direction="row" spacing={1} key={index}>
              <TextField
                fullWidth
                label={`Song ${index + 1}`}
                value={song}
                onChange={(e) => updateSong(index, e.target.value)}
                error={showError && !song.trim()}
                helperText={showError && !song.trim() ? 'Enter a song or remove this field' : ''}
                placeholder="Song title — Artist"
              />
              {songs.length > 1 && (
                <IconButton
                  aria-label="Remove song"
                  color="error"
                  onClick={() => setSongs((current) => current.filter((_, i) => i !== index))}
                >
                  <DeleteOutline />
                </IconButton>
              )}
            </Stack>
          ))}
          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={() => setSongs((current) => [...current, ''])}
          >
            Add another song
          </Button>
          <Button type="submit" size="large">
            Continue
          </Button>
        </Stack>
      </Box>
    </OnboardingLayout>
  )
}
