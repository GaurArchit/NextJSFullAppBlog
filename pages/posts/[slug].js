import PostContent from "../../components/posts/post-detail/post-content";
// import { getPostData, getPostsFiles } from "../../libs/posts-utils";

function PostDetailPage(props){
   return(
    <>
    <PostContent post={props.post}/>
    </>
   )
}

// export function getStaticProps(context){
//    const{params} =context;
//    console.log(params)
//    const {slug}=params;

//  const postData= getPostData(slug);

//  return{
//    props:{
//       post:postData
//    },
//    revalidate:600
//  }
// }
// export function getStaticPaths(){
//    const postFilenames=getPostsFiles();
//    const slugs=postFilenames.map((filename)=>filename.replace(/\.md$/,""));
//    return{
//       paths:slugs.map((slug)=>({params:{slug:slug}})),
//       fallback:false
//    }
// }
export async function getServerSideProps(context) {
   const { getPostData } = await import('../../libs/posts-utils.js'); // 👈 dynamic import, server-only
   // console.log(context)
   const headers = context.req.headers;
   console.log(headers['sec-fetch-site'])
   const { slug } = context.params;
   const postData = getPostData(slug);

   return {
      props: { post: postData }
   };
}

export default PostDetailPage;