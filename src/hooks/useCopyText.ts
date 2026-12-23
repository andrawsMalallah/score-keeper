'use client'

import { useState } from 'react'
import { toast } from '@/stores/toasts'

/** Copy-to-clipboard for the account code; `copied` flips once it has worked. */
export function useCopyText() {
  const [copied, setCopied] = useState(false)

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      toast.error('Could not copy. Select and copy the code manually.')
    }
  }

  return { copied, copy }
}
