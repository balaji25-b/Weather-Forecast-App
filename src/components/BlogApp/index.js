import {useState} from 'react'
import BlogList from '../BlogList'
import BlogForm from '../BlogForm'
import './index.css'

function BlogApp() {
  const [posts, setPosts] = useState([])
  const [editingPost, setEditingPost] = useState(null)

  const addPost = post => {
    setPosts([{...post, id: Date.now()}, ...posts])
  }

  const updatePost = updatedPost => {
    setPosts(
      posts.map(post => (post.id === updatedPost.id ? updatedPost : post)),
    )
    setEditingPost(null)
  }

  const deletePost = id => {
    setPosts(posts.filter(post => post.id !== id))
  }

  const editPost = post => {
    setEditingPost(post)
  }

  const cancelEdit = () => {
    setEditingPost(null)
  }

  return (
    <div className="blogapp">
      <h2>Blog Platform</h2>
      <BlogForm
        addPost={addPost}
        editingPost={editingPost}
        updatePost={updatePost}
        cancelEdit={cancelEdit}
      />
      <BlogList posts={posts} editPost={editPost} deletePost={deletePost} />
    </div>
  )
}

export default BlogApp
