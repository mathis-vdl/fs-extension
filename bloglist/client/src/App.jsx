import { useEffect } from 'react'
import { Routes, Route, Link, Navigate, useNavigate, useMatch } from 'react-router-dom'
import BlogList from './components/BlogList'
import BlogView from './components/BlogView'
import BlogForm from './components/BlogForm'
import LoginForm from './components/LoginForm'
import Notification from './components/Notification'
import { Container, AppBar, Toolbar, Button, Typography } from '@mui/material'
import ErrorBoundary from './components/ErrorBoundary'
import NotFound from './components/NotFound'
import { useNotification } from './stores/notificationStore'
import useBlogStore from './stores/blogStore'
import useUserStore from './stores/userStore'
import Users from './components/Users'
import User from './components/User'

const App = () => {
  const blogs = useBlogStore((state) => state.blogs)
  const initialize = useBlogStore((state) => state.initialize)
  const createBlog = useBlogStore((state) => state.createBlog)
  const likeBlog = useBlogStore((state) => state.likeBlog)
  const removeBlog = useBlogStore((state) => state.removeBlog)
  const user = useUserStore((state) => state.user)
  const login = useUserStore((state) => state.login)
  const logout = useUserStore((state) => state.logout)
  const notify = useNotification()

  const navigate = useNavigate()
  const match = useMatch('/blogs/:id')

  useEffect(() => {
    initialize()
  }, [initialize])

  const handleLogin = async (credentials) => {
    try {
      await login(credentials)
      navigate('/')
    } catch {
      notify('wrong username or password', 'error')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const handleLike = async (blog) => {
    try {
      await likeBlog(blog)
    } catch (exception) {
      console.log('error: ', exception.response.data)
      notify('like failed', 'error')
    }
  }

  const addBlog = async (blogObject) => {
    try {
      const returnedBlog = await createBlog(blogObject)
      notify(`a new blog ${returnedBlog.title} by ${returnedBlog.author} added`)
      navigate('/')
      return true
    } catch (exception) {
      console.log('error: ', exception.response.data)
      notify('blog creation failed', 'error')
      return false
    }
  }

  const handleRemove = async (blog) => {
    if (!window.confirm(`Remove blog ${blog.title} by ${blog.author}?`)) {
      return
    }

    try {
      await removeBlog(blog.id)
      notify(`removed ${blog.title}`)
      navigate('/')
    } catch (exception) {
      console.log('error: ', exception.response.data)
      notify('remove failed', 'error')
    }
  }

  const sortedBlogs = [...blogs].sort((a, b) => b.likes - a.likes)

  const blog = match ? blogs.find((b) => b.id === match.params.id) : null

  return (
    <Container>
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar>
          <Button color="inherit" component={Link} to="/">
            blogs
          </Button>
          <Button color="inherit" component={Link} to="/users">
            users
          </Button>
          {user ? (
            <>
              <Button color="inherit" component={Link} to="/create">
                create new
              </Button>
              <Typography sx={{ flexGrow: 1, ml: 2 }}>{user.name} logged in</Typography>
              <Button color="inherit" onClick={handleLogout}>
                logout
              </Button>
            </>
          ) : (
            <Button color="inherit" component={Link} to="/login">
              login
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Notification />
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<BlogList blogs={sortedBlogs} />} />
          <Route
            path="/blogs/:id"
            element={
              <BlogView
                blog={blog}
                user={user}
                handleLike={handleLike}
                handleRemove={handleRemove}
              />
            }
          />
          <Route
            path="/login"
            element={user ? <Navigate replace to="/" /> : <LoginForm handleLogin={handleLogin} />}
          />
          <Route
            path="/create"
            element={user ? <BlogForm createBlog={addBlog} /> : <Navigate replace to="/login" />}
          />
          <Route path="/users" element={<Users />} />
          <Route path="/users/:id" element={<User />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </ErrorBoundary>
    </Container>
  )
}

export default App
