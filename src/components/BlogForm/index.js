import {useEffect, useState} from 'react'
import './index.css'

function BlogForm({addPost, editingPost, updatePost, cancelEdit}) {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title)
      setBody(editingPost.body)
      setErrors({})
    } else {
      setTitle('')
      setBody('')
      setErrors({})
    }
  }, [editingPost])

  const validate = () => {
    const errs = {}
    if (!title.trim()) errs.title = 'Title is required.'
    else if (title.length < 5)
      errs.title = 'Title must be at least 5 characters.'
    if (!body.trim()) errs.body = 'Content is required.'
    else if (body.length < 20)
      errs.body = 'Content must be at least 20 characters.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (!validate()) return
    if (editingPost) {
      updatePost({...editingPost, title, body})
    } else {
      addPost({title, body})
    }
    setTitle('')
    setBody('')
  }

  return (
    <form className="blog-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className={errors.title ? 'input-error' : ''}
        />
        {errors.title && <small className="error-msg">{errors.title}</small>}
      </div>
      <div className="form-group">
        <label htmlFor="body">Content</label>
        <textarea
          id="body"
          value={body}
          onChange={e => setBody(e.target.value)}
          className={errors.body ? 'input-error' : ''}
          rows={6}
        />
        {errors.body && <small className="error-msg">{errors.body}</small>}
      </div>
      <div className="form-actions">
        <button type="submit">
          {editingPost ? 'Update Post' : 'Add Post'}
        </button>
        {editingPost && (
          <button type="button" className="cancel-btn" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}

export default BlogForm
