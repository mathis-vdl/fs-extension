import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Typography, List, ListItem, ListItemText } from '@mui/material'
import userService from '../services/users'

const User = () => {
  const { id } = useParams()
  const [users, setUsers] = useState(null)

  useEffect(() => {
    userService.getAll().then((users) => setUsers(users))
  }, [])

  if (!users) {
    return <div>loading...</div>
  }

  const user = users.find((u) => u.id === id)

  if (!user) {
    return <Typography>user not found</Typography>
  }

  return (
    <div>
      <Typography variant="h4" component="h2" gutterBottom>
        {user.name}
      </Typography>
      <Typography variant="h6" component="h3">
        added blogs
      </Typography>
      {user.blogs.length === 0 ? (
        <Typography>no blogs yet</Typography>
      ) : (
        <List>
          {user.blogs.map((blog) => (
            <ListItem key={blog.id}>
              <ListItemText primary={blog.title} />
            </ListItem>
          ))}
        </List>
      )}
    </div>
  )
}

export default User
