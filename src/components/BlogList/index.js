import BlogItem from '../BlogItem'
import './index.css'

function BlogList({posts, editPost, deletePost}) {
  if (posts.length === 0)
    return <p className="no-posts">No blog posts available. Add one above!</p>

  return (
    <div className="blog-list">
      {posts.map(post => (
        <BlogItem
          key={post.id}
          post={post}
          editPost={editPost}
          deletePost={deletePost}
        />
      ))}
    </div>
  )
}

export default BlogList
