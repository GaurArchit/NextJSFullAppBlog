import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
const postsDirectory=path.join(process.cwd(),'posts')

export function getPostsFiles(){
    return fs.readdirSync(postsDirectory)
}
 export function getPostData(postIdentifier){
    const postSlug=postIdentifier.replace(/\.md$/,"");//replacs file name 
    const filePath=path.join(postsDirectory,`${postSlug}.md`);
    const fileContent=fs.readFileSync(filePath,'utf8')
    const {data,content}=matter(fileContent);
    
    const postData={
        slug: postSlug,
        ...data,
        content
    }
    return postData;
}

export function getAllPosts(){

    const postFiles=getPostsFiles();
   const allPost= postFiles.map(postFiles=>{
        return getPostData(postFiles)
       })
  const sortedPost=   allPost.sort((postA,postB)=>postA.date >postB.date ?-1:1)
    return sortedPost
}

export function getFeaturePost(){
    const allpost =getAllPosts();
    const featurePosts=allpost.filter((post)=>post.isFeature)
    return featurePosts
}