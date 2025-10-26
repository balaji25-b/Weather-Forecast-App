import './index.css'

function BlogItem({post, editPost, deletePost}) {
  const {id, title, body} = post

  return (
    <div className="blog-item">
      <div className="blog-content">
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
      <div className="blog-actions">
        <button
          type="button"
          className="edit-btn"
          onClick={() => editPost(post)}
        >
          Edit
        </button>
        <button
          type="button"
          className="delete-btn"
          onClick={() => deletePost(id)}
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default BlogItem
