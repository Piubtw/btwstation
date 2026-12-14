import { useEffect, useState } from 'react'

import './App.css'
import useMusic from './useMusic'

function App() {

const [count, setCount] = useState(0)
const [isAbout, setIsAbout] = useState(() => window.location.hash === '#/about')

useEffect(() => {
  const updatePage = () => {
    setIsAbout(window.location.hash === '#/about')
    window.scrollTo(0, 0)
  }
  window.addEventListener('hashchange', updatePage)
  return () => window.removeEventListener('hashchange', updatePage)
}, [])
const { audioRef, canvasRef, isSoundOn, toggleAudio } = useMusic()

return (
    <>
      <video
        className="video-background"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src={`${import.meta.env.BASE_URL}video/lainvideo.mp4`} type="video/mp4" />
      </video>
      <div className="background-overlay" aria-hidden="true" />
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/duvetacoustic.flac`}
        autoPlay
        loop
        preload="auto"
      />
      <button
        type="button"
        className="audio-toggle"
        onClick={toggleAudio}
        aria-label={isSoundOn ? 'Silenciar música' : 'Ativar música'}
        aria-pressed={isSoundOn}
        title={isSoundOn ? 'Silenciar música' : 'Ativar música'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4Z" />
          {isSoundOn ? (
            <path d="M15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />
          ) : (
            <path d="m16 9 5 6m0-6-5 6" />
          )}
        </svg>
      </button>
      {isAbout ? (
        <main className="about-page">
          <h1>About</h1>
          <p><code>modern advanced knowledge</code></p>
          <a className="accent-label about-email" href="mailto:piubtw@proton.me">piubtw@proton.me</a>
        </main>
      ) : (<>
      <section id="center">
        <div className="btw-icon">
          <img className="bi-btw" src={`${import.meta.env.BASE_URL}btw-logo.svg`} alt="BTW" />
        </div>
        <div>

          <h1>BTWstation </h1>
        </div>
        <button
          type="button"
          className="accent-label counter"
          onClick={() => setCount((count) => count + 1)}
        >
          petted penguins: {count}
        </button>
      </section>
      <div className="site">
      <section id="social" className="mx-auto w-full max-w-4xl px-6">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Social</h2>
          <p className="accent-label">my other links.</p>
          <ul>
            <li>
              <a className="social-link" href="https://github.com/Piubtw" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a className="social-link" href="https://x.com/piubtw/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com

              </a>
            </li>
            <li>
              <a className="social-link" href="https://open.spotify.com/user/315mrcsi2woz5crdhmtlhl33i4gu" target="_blank">
              <svg
                 className="button-icon"
                 width="24"
                 height="24"
                 viewBox="0 0 16 16"
                 aria-hidden="true"
              >
               <use href="/icons.svg#spotify-icon" />
              </svg>
                Spotify
              </a>
            </li>
            <li>
              <a className="social-link" href="https://last.fm/user/piubtw" target="_blank">
                <svg width="24" height="24" role="img" aria-label="Last.fm"
                >
                  <use href="/icons.svg#lastfm-icon" />
                </svg>
                Last.fm
              </a>
            </li>
          </ul>
      </section>

     <canvas
       ref={canvasRef}
       className="audio-visualizer"
       width="200"
       height="44"
       role="img"
       aria-label="Visualizador da música"
     />
      <div className="badge-collection">
        <div className="badge-panel-inner">
        <img className="img" src="https://cyber.dabamos.de/88x31/anarchy1.gif" alt="Anarchy" />
        <img className="img" src="https://cyber.dabamos.de/88x31/alienow.gif" alt="Alien" />
        <img className="img" src="https://cyber.dabamos.de/88x31/anarchy-now.gif" alt="Anarchy Now" />
        <img className="img" src="https://cyber.dabamos.de/88x31/antinazi.gif" alt="Antinazi" />
        <img className="img" src="https://cyber.dabamos.de/88x31/besteyes3.gif" alt="Best Eyes" />
        <img className="img" src="https://cyber.dabamos.de/88x31/insanity.gif" alt="Insanity" />
        <img className="img" src="https://cyber.dabamos.de/88x31/blink-0.gif" alt="Blink" />
        <img className="img" src="https://cyber.dabamos.de/88x31/archlinux.gif" alt="Arch Linux" />
        <img className="img" src="https://cyber.dabamos.de/88x31/ie-pengsoft.gif" alt="IE Pengsoft" />
        <img className="img" src="https://cyber.dabamos.de/88x31/notepad4.gif" alt="Notepad" />
        <img className="img" src="https://cyber.dabamos.de/88x31/debian2.gif" alt="Debian" />
        <img className="img" src="https://cyber.dabamos.de/88x31/bloodcovered.gif" alt="Blood Covered" />
        <img className="img" src="https://cyber.dabamos.de/88x31/dbfire88.gif" alt="DB Fire" />
        <img className="img" src="https://cyber.dabamos.de/88x31/demon.gif" alt="Demon" />
        <img className="img" src="https://cyber.dabamos.de/88x31/evangelion.gif" alt="Evangelion" />
        <img className="img" src="https://cyber.dabamos.de/88x31/false.gif " alt="False" />
        <img className="img" src="https://cyber.dabamos.de/88x31/freestuffcentral.gif" alt="Free Stuff Central" />
        <img className="img" src="https://cyber.dabamos.de/88x31/geocities_area_51.gif" alt="Geocities Area 51" />
        <img className="img" src="https://cyber.dabamos.de/88x31/github-check.gif" alt="GitHub Check" />
        <img className="img" src="https://cyber.dabamos.de/88x31/gif_necro.gif" alt="GIF Necro" />
        <img className="img" src="https://cyber.dabamos.de/88x31/logo_5.gif" alt="Logo 5" />
        <img className="img" src="https://cyber.dabamos.de/88x31/hpvc-now.gif" alt="HPVC Now" />
        <img className="img" src="https://cyber.dabamos.de/88x31/psbutton.gif" alt="PS Button" />
        <img className="img" src="https://cyber.dabamos.de/88x31/gnu-linux.gif" alt="GNU Linux" />
        <img className="img" src="https://cyber.dabamos.de/88x31/miku.gif" alt="Miku" />
        <img className="img" src="https://cyber.dabamos.de/88x31/gticon.gif" alt="GT Icon" />
        <img className="img" src="https://cyber.dabamos.de/88x31/newgrounds.gif" alt="Newgrounds" />
        <img className="img" src="https://cyber.dabamos.de/88x31/halloweenradio.gif" alt="Halloween Radio" />
        <img className="img" src="https://cyber.dabamos.de/88x31/legalize_now.gif" alt="Legalize Now" />
        <img className="img" src="https://cyber.dabamos.de/88x31/hackerpowered.gif" alt="Hacker Powered" />
        <img className="img" src="https://cyber.dabamos.de/88x31/hatsunemiku1.gif" alt="Hatsune Miku" />
        <img className="img" src="https://cyber.dabamos.de/88x31/halloween1.gif" alt="Halloween" />
        <img className="img" src="https://cyber.dabamos.de/88x31/pothead.gif" alt="Pothead" />
        <img className="img" src="https://cyber.dabamos.de/88x31/ieisevil.gif" alt="IE is Evil" />
        <img className="img" src="https://cyber.dabamos.de/88x31/ilovehorror.gif" alt="I Love Horror" />
        <img className="img" src="https://cyber.dabamos.de/88x31/internetarchive.gif" alt="Internet Archive" />
        <img className="img" src="https://cyber.dabamos.de/88x31/nvbtn3.gif" alt="NV Button" />
        <img className="img" src="https://cyber.dabamos.de/88x31/linux-directory.gif" alt="Linux Directory" />
        <img className="img" src="https://cyber.dabamos.de/88x31/reshirii.gif" alt="Reshirii" />
        <img className="img" src="https://cyber.dabamos.de/88x31/anythingbut.gif" alt="Anything But Chrome" />
        <img className="img" src="https://cyber.dabamos.de/88x31/github.gif" alt="GitHub" />
        <img className="img" src="https://cyber.dabamos.de/88x31/38caution.gif" alt="38 Caution" />
        <img className="img" src="https://cyber.dabamos.de/88x31/piracy.gif" alt="Piracy" />
        <img className="img" src="https://cyber.dabamos.de/88x31/ostan.gif" alt="Ostan" />
        <img className="img" src="https://cyber.dabamos.de/88x31/devils.gif" alt="Devils" />
        <img className="img" src="https://cyber.dabamos.de/88x31/homernow.gif" alt="Homer Now" />
        <img className="img" src="https://cyber.dabamos.de/88x31/dbani.gif" alt="DB Ani" />
        <img className="img" src="https://cyber.dabamos.de/88x31/dnfbtn.gif" alt="DNF Button" />
        <img className="img" src="https://cyber.dabamos.de/88x31/kawaiibutton.gif" alt="Kawaii Button" />
        <img className="img" src="https://cyber.dabamos.de/88x31/kmfms-n.gif" alt="KMFMS N" />
        <img className="img" src="https://cyber.dabamos.de/88x31/sm_fever_button.gif" alt="Sailor Moon" />
        <img className="img" src="https://cyber.dabamos.de/88x31/vampireunlimited.gif" alt="Vampire Unlimited" />
        <img className="img" src="https://cyber.dabamos.de/88x31/mangamaisanime.gif" alt="Manga Anime" />
        <img className="img" src="https://cyber.dabamos.de/88x31/raa.gif" alt="RAA" />
        <img className="img" src="https://cyber.dabamos.de/88x31/devils_button.gif" alt="Devils cats" />
        <img className="img" src="https://cyber.dabamos.de/88x31/ralseismokingadart.gif" alt="Ralsei Smoking a Dart" />
        <img className="img" src="https://cyber.dabamos.de/88x31/spotify.gif" alt="Spotify" />
        <img className="img" src="https://cyber.dabamos.de/88x31/tohell.gif" alt="To Hell" />
        <img className="img" src="https://cyber.dabamos.de/88x31/steam.gif" alt="Steam" />
        <img className="img" src="https://cyber.dabamos.de/88x31/sandy.gif" alt="Sandy" />
        <img className="img" src="https://cyber.dabamos.de/88x31/vipper.gif" alt="Vipper" />
        <img className="img" src="https://cyber.dabamos.de/88x31/trashparadise.gif" alt="Trash Paradise" />
        <img className="img" src="https://cyber.dabamos.de/88x31/volta.gif" alt="Volta" />
        <img className="img" src="https://cyber.dabamos.de/88x31/yumenikki.gif" alt="Yume Nikki" />
        <img className="img" src="https://cyber.dabamos.de/88x31/zanarkand.gif" alt="Zanarkand" />
        <img className="img" src="https://cyber.dabamos.de/88x31/nvidia.gif" alt="NVIDIA" />
        <img className="img" src="https://cyber.dabamos.de/88x31/z3r0s.gif" alt="Z3R0S" />
        <img className="img" src="https://cyber.dabamos.de/88x31/nofuckingthanks.gif" alt="No Fucking Thanks" />
        <img className="img" src="https://cyber.dabamos.de/88x31/beyes.gif" alt="B Eyes" />
        <img className="img" src="https://cyber.dabamos.de/88x31/no.gif" alt="No" />
        </div>
      </div>

      </div>
      </>)}
   <footer className="end">
     <nav className="footer-nav" aria-label="Navegação principal">
       <a href="#/" aria-label="Início" title="Início" aria-current={!isAbout ? 'page' : undefined}>
         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9" /></svg>
       </a>
       <a href="#/about" aria-label="About" title="About" aria-current={isAbout ? 'page' : undefined}>
         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v6m0-10v.01" /></svg>
       </a>
     </nav>
      <h5>
        © 2026 BTW. All rights reserved.
      </h5>
    </footer>
  </>
)
}


export default App
