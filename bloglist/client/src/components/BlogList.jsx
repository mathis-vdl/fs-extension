import { Link } from 'react-router-dom'
import { Typography, List, ListItemButton, ListItemText, Paper } from '@mui/material'

const BlogList = ({ blogs }) => (
  <div>
    <Typography variant="h4" component="h2" gutterBottom>
      blogs
    </Typography>
    <Paper>
      <List>
        {blogs.map((blog) => (
          <ListItemButton key={blog.id} component={Link} to={`/blogs/${blog.id}`} className="blog">
            <ListItemText primary={blog.title} secondary={blog.author} />
          </ListItemButton>
        ))}
      </List>
    </Paper>
  </div>
)

export default BlogList
