import Head from "next/head";
import Featuredposts from "../components/home-page/featured-posts";
import Hero from "../components/home-page/hero";
import { getFeaturePost } from "../libs/posts-utils";

// // const DUMMY_POSTS=[
// //     {slug:'getting-strted-nextJS',title:'Getting Strted with Next JS',image:'getting-started-nextjs.png',excerpts:"Next Js is the best",date:'2023-09-10'},
// //      {slug:'getting-strted-nextJS',title:'Getting Strted with Next JS',image:'getting-started-nextjs.png',excerpts:"Next Js is the best2",date:'2023-01-10'},
// //       {slug:'getting-strted-nextJS',title:'Getting Strted with Next JS',image:'getting-started-nextjs.png',excerpts:"Next Js is the best3",date:'2023-05-10'}
// ]
function HomePage(props){
    return(
        <>
        <Head>
            <title>Archit Coding Blog </title>
            <meta name="description" content="I post about programing and fun "/>
        </Head>
        <h1>This is full Next Js Project </h1>
        <Hero/>
        <Featuredposts posts={props.posts}/>
        </>
    )
}
export function getStaticProps(){
    const featurePosts =getFeaturePost();
    console.log(featurePosts.images);
    return {
        props:{
            posts:featurePosts
        },
        revalidate:60
    }
}
export default HomePage;

