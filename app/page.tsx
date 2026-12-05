'use client'

import { PhoneShell } from '@/components/mini/PhoneShell'
import { PrototypeProvider } from '@/context/prototype-context'

export default function Page() {
  return (
    <PrototypeProvider>
      <PhoneShell />
    </PrototypeProvider>
  )
}
