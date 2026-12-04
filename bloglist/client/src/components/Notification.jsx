import { Alert } from '@mui/material'
import useNotificationStore from '../stores/notificationStore'

const Notification = () => {
  const message = useNotificationStore((state) => state.message)
  const type = useNotificationStore((state) => state.type)
  if (message === null) {
    return null
  }

  return (
    <Alert severity={type} className={type} sx={{ mb: 2 }}>
      {message}
    </Alert>
  )
}

export default Notification
