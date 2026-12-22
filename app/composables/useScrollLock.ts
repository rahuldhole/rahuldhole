let lockCount = 0

export function lockBodyScroll() {
  if (!import.meta.client) return
  lockCount += 1
  if (lockCount === 1) {
    document.body.style.overflow = 'hidden'
  }
}

export function unlockBodyScroll() {
  if (!import.meta.client) return
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) {
    document.body.style.overflow = ''
  }
}
