import { create } from 'zustand'
import blogService from '../services/blogs'

const useBlogStore = create((set) => ({
  blogs: [],

  initialize: async () => {
    const blogs = await blogService.getAll()
    set({ blogs })
  },

  createBlog: async (blogObject) => {
    const newBlog = await blogService.create(blogObject)
    set((state) => ({ blogs: state.blogs.concat(newBlog) }))
    return newBlog
  },

  likeBlog: async (blog) => {
    const updatedData = {
      title: blog.title,
      author: blog.author,
      url: blog.url,
      likes: blog.likes + 1,
      user: blog.user.id,
    }
    const returnedBlog = await blogService.update(blog.id, updatedData)
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === blog.id ? { ...returnedBlog, user: blog.user } : b)),
    }))
  },

  removeBlog: async (id) => {
    await blogService.remove(id)
    set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) }))
  },

  addComment: async (id, comment) => {
    const returnedBlog = await blogService.addComment(id, comment)
    set((state) => ({
      blogs: state.blogs.map((b) => (b.id === id ? returnedBlog : b)),
    }))
  },
}))

export default useBlogStore
