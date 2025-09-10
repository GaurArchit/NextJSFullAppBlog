import React from 'react'
import classes from './hero.module.css'
import PostGrid from '../posts/posts-grid'
function Featuredposts(props) {
  return (
    <section className={classes.latest}>
      <h2>Featured Post </h2>
      <PostGrid posts={props.posts} />
    </section>
  )
}

export default Featuredposts
