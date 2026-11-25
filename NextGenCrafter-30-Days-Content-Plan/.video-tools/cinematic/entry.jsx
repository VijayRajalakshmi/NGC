import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { FrameProvider } from './motionRuntime.jsx'
import { Day01Overlay } from './Day01Overlay.jsx'

const App = () => {
  const [frame, setFrame] = useState(0)
  window.__setFrame = (f) => setFrame(f)
  const { iconDataUri, logoDataUri } = window.__ASSETS__
  return (
    <FrameProvider frame={frame} fps={30} width={1080} height={1920}>
      <Day01Overlay iconDataUri={iconDataUri} logoDataUri={logoDataUri} />
    </FrameProvider>
  )
}

createRoot(document.getElementById('root')).render(<App />)
