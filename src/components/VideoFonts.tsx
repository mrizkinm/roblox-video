import {useEffect, useState, type ReactNode} from 'react';
import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

let fontsReady: Promise<void> | undefined;

function loadFonts() {
  fontsReady ??= Promise.all([
    new FontFace('Nunito', 'url("' + staticFile('fonts/Nunito.ttf') + '")', {weight: '200 1000'}).load(),
    new FontFace('Fredoka', 'url("' + staticFile('fonts/Fredoka.ttf') + '")', {weight: '300 700'}).load(),
  ]).then((fonts) => {
    fonts.forEach((font) => document.fonts.add(font));
  });
  return fontsReady;
}

export const VideoFonts = ({children}: {children: ReactNode}) => {
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('Loading local video fonts'));
  useEffect(() => {
    let active = true;
    loadFonts().then(() => {
      if (active) setReady(true);
      continueRender(handle);
    }).catch(cancelRender);
    return () => { active = false; };
  }, [handle]);
  return ready ? children : null;
};
