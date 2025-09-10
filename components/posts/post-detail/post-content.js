import PostHeader from "./post-header.js";
import ReactMarkdown from "react-markdown";
import classes from "./post-content.module.css";
import Image from "next/image.js";
import {Prism as SyntaxHighlighter} from 'react-syntax-highlighter'
import {atomDark} from 'react-syntax-highlighter/dist/cjs/styles/prism'
// const Dummy_post = {
//   slug: "getting-strted-nextJS",
//   title: "Getting Strted with Next JS",
//   image: "getting-started-nextjs.png",
//   content:`# This is a first post`,
//   date: "2023-09-10",
// };

function PostContent(props) {
  const { post } = props;
  const imagePath = `/images/posts/${post.slug}/${post.image}`;
  const customComponents = {
    img(image) {
      return (
        <Image
          src={`/images/posts/${post.slug}/${image.src}`} 
          alt={image.alt || "Post image"}
          width={600}
          height={300}
        />
      );
    },
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || "");
      return !inline && match ? (
        <SyntaxHighlighter
          style={atomDark}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {String(children).replace(/\n$/, "")}
        </SyntaxHighlighter>
      ) : (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
  };


  return (
    <article className={classes.content}>
      <PostHeader title={post.title} image={imagePath} />
     <ReactMarkdown components={customComponents}>
        {post.content}
      </ReactMarkdown>
    </article>
  );
}

export default PostContent;
