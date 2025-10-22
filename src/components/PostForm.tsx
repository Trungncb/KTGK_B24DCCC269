import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Post } from "../types/Post";
import "./PostForm.css";

interface Props {
  onSave: (post: Post) => void;
  isEditing?: boolean;
  posts?: Post[];
}

const PostForm: React.FC<Props> = ({ onSave, isEditing = false, posts = [] }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [post, setPost] = useState<Post>({
    id: Date.now(),
    title: "",
    author: "",
    category: "",
    date: new Date().toLocaleDateString(),
    content: "",
    thumbnail: "",
  });

  useEffect(() => {
    if (isEditing && id) {
      const postToEdit = posts.find(p => p.id === Number(id));
      if (postToEdit) {
        setPost(postToEdit);
      } else {
        navigate('/posts');
      }
    }
  }, [isEditing, id, posts, navigate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setPost((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!post.title || !post.content) {
      alert("⚠️ Vui lòng nhập tiêu đề và nội dung!");
      return;
    }

    onSave(post);
    navigate("/posts");
  };

  return (
    <div className="container form-container">
      <h2>📝 Đăng bài mới</h2>
      <form onSubmit={handleSubmit}>
        <label>Tiêu đề:</label>
        <input
          type="text"
          name="title"
          value={post.title}
          onChange={handleChange}
          placeholder="Nhập tiêu đề bài viết"
        />

        <label>Tác giả:</label>
        <input
          type="text"
          name="author"
          value={post.author}
          onChange={handleChange}
          placeholder="Tên tác giả"
        />

        <label>Thể loại:</label>
        <input
          type="text"
          name="category"
          value={post.category}
          onChange={handleChange}
          placeholder="VD: ReactJS, TypeScript..."
        />

        <label>Ảnh bìa (URL):</label>
        <input
          type="text"
          name="thumbnail"
          value={post.thumbnail}
          onChange={handleChange}
          placeholder="https://picsum.photos/400/250"
        />

        <label>Nội dung:</label>
        <textarea
          name="content"
          value={post.content}
          onChange={handleChange}
          placeholder="Nhập nội dung bài viết..."
          rows={6}
        ></textarea>

        <button type="submit" className="btn-submit">
          Đăng bài
        </button>
      </form>
    </div>
  );
};

export default PostForm;
