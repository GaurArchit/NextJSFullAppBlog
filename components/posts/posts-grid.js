import React from 'react'
import PostItem from './posts-item'
import classes from './posts-grid.module.css'
function PostGrid(props) {
    const {posts}=props
  return (
    <div>
        <ul className={classes.grid}>
      {posts.map(post=><PostItem key={post.slug} {...post}/>)}
      </ul>
    </div>
  )
}

export default PostGrid
