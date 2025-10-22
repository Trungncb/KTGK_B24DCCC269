import React from "react";
import { useNavigate } from "react-router-dom";
import { Post } from "../types/Post";
import "./PostList.css";

interface Props {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostList: React.FC<Props> = ({ posts, onDelete }) => {
  const navigate = useNavigate(); 

  return (
    <div className="container post-list">
      <h2>Danh sách bài viết</h2>
      <div className="posts-grid">
        {posts.map((post) => (
          <div key={post.id} className="post-card">
            <img src={post.thumbnail} alt={post.title} />
            <h3>{post.title}</h3>
            <p className="meta">
              {post.author} • {post.category} • {post.date}
            </p>
            <p className="excerpt">{post.content.slice(0, 90)}...</p>

            <div className="card-buttons">
              <button
                type="button"
                className="btn-small"
                onClick={() => navigate(`/posts/${post.id}`)}
              >
                Đọc thêm
              </button>

              <button
                type="button"
                className="btn-edit"
                onClick={() => navigate(`/edit/${post.id}`)}
              >
                Chỉnh sửa
              </button>

              <button
                type="button"
                className="btn-delete"
                onClick={() => onDelete(post.id)}
              >
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostList;
