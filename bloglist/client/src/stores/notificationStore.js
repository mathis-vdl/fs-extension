import { create } from 'zustand'

let timeoutId = null

const useNotificationStore = create((set) => ({
  message: null,
  type: 'success',
  notify: (message, type = 'success') => {
    clearTimeout(timeoutId)
    set({ message, type })
    timeoutId = setTimeout(() => set({ message: null }), 5000)
  },
}))

export const useNotification = () => useNotificationStore((state) => state.notify)
export default useNotificationStore
