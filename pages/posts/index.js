import AllPostsPage from "../../components/posts/all-post.js";
import { getAllPosts } from "../../libs/posts-utils.js";

// const DUMMY_POSTS = [
//   {
//     slug: "getting-strted-nextJS",
//     title: "Getting Strted with Next JS",
//     image: "getting-started-nextjs.png",
//     excerpts: "Next Js is the best",
//     date: "2023-09-10",
//   },
//   {
//     slug: "getting-strted-nextJS",
//     title: "Getting Strted with Next JS",
//     image: "getting-started-nextjs.png",
//     excerpts: "Next Js is the best2",
//     date: "2023-01-10",
//   },
//   {
//     slug: "getting-strted-nextJS",
//     title: "Getting Strted with Next JS",
//     image: "getting-started-nextjs.png",
//     excerpts: "Next Js is the best3",
//     date: "2023-05-10",
//   },
// ];

function AllPosts(props) {
  return (
    <>
      <AllPostsPage posts={props.posts} />
    </>
  );
}
export function getStaticProps(){
  const allPosts=getAllPosts();

  return{
    props:{
      posts:allPosts
    },
    revalidate:60
  }

}
export default AllPosts;
