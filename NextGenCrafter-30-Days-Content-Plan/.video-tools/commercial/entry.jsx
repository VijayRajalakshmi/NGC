import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { FrameProvider } from '../cinematic/motionRuntime.jsx'
import { CommercialOverlay } from './CommercialOverlay.jsx'

const App = () => {
  const [frame, setFrame] = useState(0)
  window.__setFrame = (f) => setFrame(f)
  const { dayObj, cfg, actFrames, totalFrames, iconDataUri, logoDataUri } = window.__PAYLOAD__
  return (
    <FrameProvider frame={frame} fps={30} width={1080} height={1920}>
      <CommercialOverlay
        dayObj={dayObj}
        cfg={cfg}
        actFrames={actFrames}
        totalFrames={totalFrames}
        iconDataUri={iconDataUri}
        logoDataUri={logoDataUri}
      />
    </FrameProvider>
  )
}

createRoot(document.getElementById('root')).render(<App />)
