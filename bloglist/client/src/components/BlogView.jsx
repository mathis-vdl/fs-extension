import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Link as MuiLink,
  List,
  ListItem,
  ListItemText,
  TextField,
  Box,
} from '@mui/material'
import { useState } from 'react'
import useBlogStore from '../stores/blogStore'
import { useNotification } from '../stores/notificationStore'

const BlogView = ({ blog, user, handleLike, handleRemove }) => {
  const [comment, setComment] = useState('')
  const addComment = useBlogStore((state) => state.addComment)
  const notify = useNotification()

  if (!blog) {
    return null
  }

  const handleComment = async (event) => {
    event.preventDefault()
    try {
      await addComment(blog.id, comment)
      setComment('')
    } catch {
      notify('adding comment failed', 'error')
    }
  }

  const isOwner = user && blog.user && blog.user.username === user.username

  return (
    <Card className="blog-view" sx={{ maxWidth: 600 }}>
      <CardContent>
        <Typography variant="h5" component="h2">
          {blog.title}
        </Typography>
        <Typography color="text.secondary" gutterBottom>
          by {blog.author}
        </Typography>
        <MuiLink href={blog.url} target="_blank" rel="noopener noreferrer">
          {blog.url}
        </MuiLink>
        <Typography sx={{ mt: 2 }}>likes {blog.likes}</Typography>
        <Typography variant="body2" color="text.secondary">
          added by {blog.user.name}
        </Typography>
      </CardContent>

      {user && (
        <CardActions>
          <Button variant="outlined" onClick={() => handleLike(blog)}>
            like
          </Button>
          {isOwner && (
            <Button variant="outlined" color="error" onClick={() => handleRemove(blog)}>
              remove
            </Button>
          )}
        </CardActions>
      )}
      <CardContent>
        <Typography variant="h6" component="h3">
          comments
        </Typography>
        <Box component="form" onSubmit={handleComment} sx={{ display: 'flex', gap: 1, my: 1 }}>
          <TextField
            label="comment"
            size="small"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <Button type="submit" variant="contained" disabled={!comment.trim()}>
            add comment
          </Button>
        </Box>
        {blog.comments.length === 0 ? (
          <Typography color="text.secondary">no comments yet</Typography>
        ) : (
          <List dense>
            {blog.comments.map((comment, index) => (
              <ListItem key={index}>
                <ListItemText primary={comment} />
              </ListItem>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  )
}

export default BlogView
