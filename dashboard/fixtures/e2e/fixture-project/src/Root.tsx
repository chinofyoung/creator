import React from 'react';
import { AbsoluteFill, Audio, Composition, staticFile } from 'remotion';

const TestTone: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ padding: '80px 120px', borderRadius: 32, backgroundColor: '#222', color: '#eee', fontSize: 140, fontFamily: 'sans-serif', fontWeight: 700 }}>
      FIXTURE
    </div>
    <Audio src={staticFile('noise.wav')} />
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <Composition id="TestTone" component={TestTone} durationInFrames={180} fps={30} width={1080} height={1920} />
);
