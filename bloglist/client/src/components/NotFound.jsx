import { Link } from 'react-router-dom'
import { Typography, Button } from '@mui/material'

const NotFound = () => (
  <div>
    <Typography variant="h4" component="h2" gutterBottom>
      Page not found
    </Typography>
    <Typography gutterBottom>The page you are looking for does not exist.</Typography>
    <Button variant="contained" component={Link} to="/">
      back to blogs
    </Button>
  </div>
)

export default NotFound
