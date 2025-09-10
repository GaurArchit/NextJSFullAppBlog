import React from 'react'
import classes from './hero.module.css'
import Image from 'next/image';


function Hero() {
  return (
    <div>
      <section className={classes.hero}>
        <div className={classes.image}>
            <Image src="" alt='An image showing me ' width={300} height={300}/>
        </div>
        <h1>Hi , I am Archit </h1>
        <p>This is my profile where I have defined my skill set </p>
      </section>
    </div>
  )
}

export default Hero;
