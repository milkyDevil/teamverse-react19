import { RouterProvider } from 'react-router-dom'
import { router } from './routes'
import { SpeechProvider } from './contexts/SpeechContext'

function App() {
  return (
    <SpeechProvider>
      <RouterProvider router={router} />
    </SpeechProvider>
  )
}

export default App
