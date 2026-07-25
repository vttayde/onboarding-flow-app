import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Profile = { name: string; age: string; email: string; picture: string }
export type Payment = { cardNumber: string; expiry: string; cvv: string }
export type OnboardingState = {
  loggedIn: boolean
  currentStep: number
  completed: boolean
  profile: Profile
  songs: string[]
  payment: Payment
}
const empty: OnboardingState = {
  loggedIn: false,
  currentStep: 1,
  completed: false,
  profile: { name: '', age: '', email: '', picture: '' },
  songs: [''],
  payment: { cardNumber: '', expiry: '', cvv: '' },
}
const load = (): OnboardingState => {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem('onboarding-state') || 'null') }
  } catch {
    return empty
  }
}
const slice = createSlice({
  name: 'onboarding',
  initialState: load(),
  reducers: {
    login: (state) => {
      state.loggedIn = true
    },
    logout: () => empty,
    restartOnboarding: (state) => {
      state.completed = false
      state.currentStep = 1
      state.profile = empty.profile
      state.songs = empty.songs
      state.payment = empty.payment
    },
    saveProfile: (state, action: PayloadAction<Profile>) => {
      state.profile = action.payload
    },
    saveSongs: (state, action: PayloadAction<string[]>) => {
      state.songs = action.payload
    },
    savePayment: (state, action: PayloadAction<Payment>) => {
      state.payment = action.payload
    },
    setStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload
    },
    finish: (state) => {
      state.completed = true
      state.currentStep = 4
    },
  },
})
export const {
  login,
  logout,
  restartOnboarding,
  saveProfile,
  saveSongs,
  savePayment,
  setStep,
  finish,
} = slice.actions
export const store = configureStore({ reducer: { onboarding: slice.reducer } })
store.subscribe(() =>
  localStorage.setItem('onboarding-state', JSON.stringify(store.getState().onboarding)),
)
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
