import React from 'react'
import classes from './all-posts.module.css'
import PostGrid from './posts-grid'
function AllPosts(props) {
  return (
    <div>
      <section className={classes.posts}></section>
      <h1>AllPosts</h1>
     <PostGrid posts={props.posts}/>
    </div>
  )
}

export default AllPosts
