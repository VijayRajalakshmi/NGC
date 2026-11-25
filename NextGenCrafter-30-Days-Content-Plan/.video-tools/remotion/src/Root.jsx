import React from 'react'
import { Composition } from 'remotion'
import { Day01Cinematic } from './Day01Cinematic.jsx'

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="Day01Cinematic"
        component={Day01Cinematic}
        durationInFrames={1665}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  )
}
