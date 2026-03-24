'use client'

import { useEffect, useState } from 'react'

export function useNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default')

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = async () => {
    if (!('Notification' in window)) return
    const result = await Notification.requestPermission()
    setPermission(result)
    return result
  }

  const notify = (title: string, body: string) => {
    if (permission !== 'granted') return
    new Notification(title, { body, icon: '/icon.png' })
  }

  return { permission, requestPermission, notify }
}
