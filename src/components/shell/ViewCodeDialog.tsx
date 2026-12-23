'use client'

import { useRememberedCode } from '@/hooks/useCodeAuth'
import { useCopyText } from '@/hooks/useCopyText'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

/**
 * Shows this account's code again, on any device that has generated OR
 * signed into it. Supabase never stores the plaintext code anywhere
 * retrievable after signUp/signInWithPassword — it is only ever used as a
 * password, then hashed — so this can only work by reading back what
 * useGenerateCode/useSignInWithCode each save locally on success (see
 * rememberCode in lib/auth/code.ts). A device that has never done either has
 * nothing to show here yet.
 */
export function ViewCodeDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { data: code, isPending } = useRememberedCode()
  const { copied, copy } = useCopyText()

  return (
    <Modal open={open} title="Your code" onClose={onClose}>
      {isPending ? (
        <p className="text-muted">Loading…</p>
      ) : code ? (
        <>
          <p className="numerals rounded-2xl bg-raise py-4 text-center text-6xl font-extrabold tracking-[0.15em] text-fg">
            {code}
          </p>
          <p className="text-muted">
            Share this with anyone who needs to sign in — there is no email
            recovery, so this code is the only way into the account.
          </p>
          <Button variant="primary" onClick={() => copy(code)}>
            {copied ? 'Copied' : 'Copy code'}
          </Button>
        </>
      ) : (
        <p className="text-muted">
          This device doesn&rsquo;t have your code saved — sign in with it
          here once and it&rsquo;ll be remembered for next time, or check a
          device that has signed in before.
        </p>
      )}
    </Modal>
  )
}
