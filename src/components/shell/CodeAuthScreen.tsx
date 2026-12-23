'use client'

import { useState } from 'react'
import { CODE_LENGTH } from '@/lib/auth/code'
import {
  useConfirmSessionSaved,
  useGenerateCode,
  useSignInWithCode,
} from '@/hooks/useCodeAuth'
import { useCopyText } from '@/hooks/useCopyText'
import { Button } from '@/components/ui/Button'
import { Logo } from '@/components/ui/Logo'

type Mode = 'choose' | 'generated' | 'enter'

/**
 * Full-screen entry gate shown whenever no session exists (AuthGate renders
 * this instead of the app). Not a <dialog> like ConfirmDialog/VictoryModal —
 * this fully replaces the shell rather than overlaying it, so it has no
 * backdrop/cancel affordance of its own.
 */
export function CodeAuthScreen() {
  const [mode, setMode] = useState<Mode>('choose')
  const [generatedCode, setGeneratedCode] = useState<string | null>(null)
  const [enteredCode, setEnteredCode] = useState('')
  const { copied, copy } = useCopyText()

  const generateCode = useGenerateCode()
  const signIn = useSignInWithCode()
  const confirmSaved = useConfirmSessionSaved()

  function handleGenerate() {
    generateCode.mutate(undefined, {
      onSuccess: (code) => {
        setGeneratedCode(code)
        setMode('generated')
      },
    })
  }

  return (
    <main className="page-enter flex flex-1 items-center justify-center p-5">
      <div className="w-full max-w-sm space-y-8 text-center">
        <div>
          <Logo className="mx-auto size-28 text-fg" />
          <h1 className="mt-3 font-display text-5xl font-extrabold text-fg">
            Score Keeper
          </h1>
          <p className="mt-1 text-muted">
            Keep score for cards and domino matches between two teams.
          </p>
        </div>

        {mode === 'choose' && (
          <div className="space-y-3">
            <Button
              variant="primary"
              className="min-h-14 w-full text-lg"
              disabled={generateCode.isPending}
              onClick={handleGenerate}
            >
              Generate a code to start
            </Button>
            <Button
              variant="secondary"
              className="min-h-14 w-full text-lg"
              onClick={() => setMode('enter')}
            >
              Enter your code
            </Button>
          </div>
        )}

        {mode === 'generated' && generatedCode && (
          <div className="card space-y-4 p-5">
            <p className="numerals text-6xl font-extrabold tracking-[0.15em] text-fg">
              {generatedCode}
            </p>

            <Button variant="secondary" className="w-full" onClick={() => copy(generatedCode)}>
              {copied ? 'Copied' : 'Copy code'}
            </Button>

            <p className="text-muted">
              This code is your account — use it to sign in from any device.
            </p>

            <Button variant="primary" className="w-full" onClick={confirmSaved}>
              Sign in
            </Button>
          </div>
        )}

        {mode === 'enter' && (
          <form
            className="space-y-3"
            onSubmit={(event) => {
              event.preventDefault()
              signIn.mutate(enteredCode)
            }}
          >
            <label className="block text-left">
              <span className="sr-only">Your code</span>
              <input
                autoFocus
                value={enteredCode}
                onChange={(event) =>
                  setEnteredCode(event.target.value.toUpperCase())
                }
                maxLength={CODE_LENGTH}
                placeholder="7F3K9Q"
                className="field numerals h-20 w-full text-center text-4xl font-bold tracking-[0.2em]"
              />
            </label>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={signIn.isPending}
            >
              Sign in
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="w-full"
              onClick={() => setMode('choose')}
            >
              Back
            </Button>
          </form>
        )}
      </div>
    </main>
  )
}
