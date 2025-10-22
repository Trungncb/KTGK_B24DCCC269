import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Post } from "../types/Post";
import "./PostForm.css";

interface Props {
  onAddPost: (post: Post) => void;
}

const PostForm: React.FC<Props> = ({ onAddPost }) => {
  const navigate = useNavigate();

  const [post, setPost] = useState<Post>({
    id: 0,
    title: "",
    author: "",
    category: "",
    date: new Date().toLocaleDateString("vi-VN"),
    content: "",
    thumbnail: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setPost({ ...post, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!post.title || !post.content) {
      alert("Vui lòng nhập đầy đủ tiêu đề và nội dung!");
      return;
    }
    onAddPost(post);
    navigate("/posts"); // quay lại danh sách
  };

  return (
    <div className="container post-form">
      <h2>✍️ Viết bài mới</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Tiêu đề bài viết"
          value={post.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="author"
          placeholder="Tác giả"
          value={post.author}
          onChange={handleChange}
        />
        <input
          type="text"
          name="category"
          placeholder="Danh mục"
          value={post.category}
          onChange={handleChange}
        />
        <input
          type="text"
          name="thumbnail"
          placeholder="Link ảnh (thumbnail)"
          value={post.thumbnail}
          onChange={handleChange}
        />
        <textarea
          name="content"
          placeholder="Nội dung bài viết..."
          rows={8}
          value={post.content}
          onChange={handleChange}
          required
        />

        <div className="form-buttons">
          <button type="submit" className="btn-submit">
            Đăng bài
          </button>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => navigate("/posts")}
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
