import React from "react";
import { useParams, Link } from "react-router-dom";
import { Post } from "../types/Post";
import "./PostDetail.css";

interface Props {
  posts: Post[];
}

const PostDetail: React.FC<Props> = ({ posts }) => {
  const { id } = useParams<{ id: string }>();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <div className="container">
        <h2>Không tìm thấy bài viết!</h2>
        <Link to="/posts" className="btn">
          ⬅ Quay lại
        </Link>
      </div>
    );
  }

  return (
    <div className="container detail">
      <img src={post.thumbnail} alt={post.title} />
      <h2>{post.title}</h2>
      <p className="meta">
        {post.author} - {post.category} - {post.date}
      </p>
      <p className="content">{post.content}</p>

      <div className="buttons">
        <Link to="/posts" className="btn">
          ⬅ Quay lại
        </Link>
        <Link to={`/posts/edit/${post.id}`} className="btn-edit">
          Chỉnh sửa
        </Link>
      </div>
    </div>
  );
};

export default PostDetail;
