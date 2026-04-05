import { useRef, useState } from 'react'
import './App.css'

const ROLL_PREFIX = '22S11A6'

const emojiBursts = [
  { symbol: '🤣', className: 'emoji emoji-top-left' },
  { symbol: '😜', className: 'emoji emoji-bottom-left' },
  { symbol: '😎', className: 'emoji emoji-top-right' },
  { symbol: '😂', className: 'emoji emoji-bottom-right' },
  { symbol: '🌀', className: 'squiggle squiggle-left' },
  { symbol: '🌀', className: 'squiggle squiggle-right' },
]

function App() {
  const [friendName, setFriendName] = useState('')
  const [rollSuffix, setRollSuffix] = useState('')
  const [step, setStep] = useState('form')
  const [error, setError] = useState('')
  const audioRef = useRef(null)
  const hasPlayedRef = useRef(false)

  const fullRollNumber = `${ROLL_PREFIX}${rollSuffix}`

  function handleRollChange(event) {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 3)
    setRollSuffix(digitsOnly)
    if (error) {
      setError('')
    }
  }

  function handleNameChange(event) {
    setFriendName(event.target.value)
    if (error) {
      setError('')
    }
  }

  function handleDetailsSubmit(event) {
    event.preventDefault()

    const cleanName = friendName.trim()

    if (!cleanName) {
      setError('Enter your friend name first.')
      return
    }

    if (rollSuffix.length !== 3) {
      setError('Enter exactly 3 digits after 22S11A6.')
      return
    }

    setFriendName(cleanName)
    setError('')
    setStep('invite')
  }

  async function handleReveal() {
    setStep('reveal')

    if (!hasPlayedRef.current && audioRef.current) {
      hasPlayedRef.current = true

      try {
        audioRef.current.currentTime = 0
        await audioRef.current.play()
      } catch {
        // Ignore autoplay or missing-file errors so the prank reveal still works.
      }
    }
  }

  function handleReset() {
    setStep('form')
    setFriendName('')
    setRollSuffix('')
    setError('')
    hasPlayedRef.current = false

    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }

  return (
    <main className={`app-shell ${step === 'reveal' ? 'is-reveal' : ''}`}>
      <audio ref={audioRef} src="/audio.mp3" preload="auto" />

      <div className="background-glow background-glow-left" aria-hidden="true" />
      <div className="background-glow background-glow-right" aria-hidden="true" />
      <div className="dot dot-one" aria-hidden="true" />
      <div className="dot dot-two" aria-hidden="true" />
      <div className="dot dot-three" aria-hidden="true" />

      {step !== 'reveal' ? (
        <section className="card" aria-labelledby="slam-title">
          <p className="eyebrow">Write Slam for Murthy</p>
          <h1 id="slam-title">
            {step === 'form'
              ? 'Enter the details to start the slam.'
              : 'Start writing slam for Murthy'}
          </h1>

          {step === 'form' ? (
            <form className="slam-form" onSubmit={handleDetailsSubmit}>
              <label className="field">
                <span>Your name</span>
                <input
                  type="text"
                  placeholder="Enter name"
                  value={friendName}
                  onChange={handleNameChange}
                />
              </label>

              <label className="field">
                <span>Roll number</span>
                <div className="roll-input">
                  <span className="roll-prefix">{ROLL_PREFIX}</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="000"
                    value={rollSuffix}
                    onChange={handleRollChange}
                    maxLength={3}
                  />
                </div>
              </label>

              {error ? <p className="error-text">{error}</p> : null}

              <button className="primary-button" type="submit">
                Continue
              </button>
            </form>
          ) : (
            <div className="invite-panel">
              <div className="detail-pill">
                <span>Name</span>
                <strong>{friendName}</strong>
              </div>
              <div className="detail-pill">
                <span>Roll no.</span>
                <strong>{fullRollNumber}</strong>
              </div>
              <p className="invite-copy">
                Everything looks ready. Click below to start writing the slam.
              </p>
              <button className="primary-button" type="button" onClick={handleReveal}>
                Click to write
              </button>
              <button className="secondary-button" type="button" onClick={handleReset}>
                Edit details
              </button>
            </div>
          )}
        </section>
      ) : (
        <section className="reveal-screen" aria-labelledby="reveal-title">
          <div className="reveal-copy">
            {/* <p className="eyebrow">1 April</p> */}
            <h1 id="reveal-title">
              Hey <span>{friendName}</span>!
              <br />
              It&apos;s April Fool&apos;s Day
            </h1>
            {/* <p className="reveal-subtitle">
              Roll no. <strong>{fullRollNumber}</strong> just walked straight into Murthy&apos;s prank.
            </p> */}
            <p className="reveal-name">April Fool, {friendName}! 🎉😂🤪</p>
            <button className="primary-button reveal-button" type="button" onClick={handleReset}>
              comeback!
            </button>
          </div>

          <div className="emoji-cloud" aria-hidden="true">
            {emojiBursts.map(({ symbol, className }) => (
              <span key={`${className}-${symbol}`} className={className}>
                {symbol}
              </span>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

export default App
