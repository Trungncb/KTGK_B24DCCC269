import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";
import { Post } from "./types/Post";
import "./App.css";

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Khám phá React Router v6",
      author: "Bảo Trung",
      category: "Frontend",
      date: "22/10/2025",
      content:
        "React Router v6 mang lại nhiều thay đổi đáng kể về cú pháp và cách định nghĩa route. Phiên bản này giúp cấu trúc route linh hoạt và dễ đọc hơn.",
      thumbnail: "https://picsum.photos/400/250?random=1",
    },
    {
      id: 2,
      title: "Giới thiệu TypeScript cho người mới bắt đầu",
      author: "Minh Hoàng",
      category: "Programming",
      date: "21/10/2025",
      content:
        "TypeScript giúp bạn phát hiện lỗi sớm trong quá trình lập trình và tăng độ ổn định của dự án lớn. Đây là ngôn ngữ mở rộng từ JavaScript với kiểu dữ liệu tĩnh.",
      thumbnail: "https://picsum.photos/400/250?random=2",
    },
    {
      id: 3,
      title: "Sức mạnh của React Hooks",
      author: "Hồng Phúc",
      category: "ReactJS",
      date: "20/10/2025",
      content:
        "React Hooks cho phép bạn sử dụng state và lifecycle trong component function. Các hook phổ biến như useState, useEffect giúp mã ngắn gọn và dễ bảo trì hơn.",
      thumbnail: "https://picsum.photos/400/250?random=3",
    },
    {
      id: 4,
      title: "Xây dựng ứng dụng Todo App với React",
      author: "Trung",
      category: "Project",
      date: "19/10/2025",
      content:
        "Ứng dụng Todo App là bài tập kinh điển khi học React. Bài viết này hướng dẫn từng bước tạo, chỉnh sửa, và xóa công việc với state quản lý hiệu quả.",
      thumbnail: "https://picsum.photos/400/250?random=4",
    },
    {
      id: 5,
      title: "Kết nối API bằng Axios trong React",
      author: "Ngọc Ánh",
      category: "Backend",
      date: "18/10/2025",
      content:
        "Axios là thư viện HTTP mạnh mẽ, giúp tương tác API đơn giản hơn. Bài viết hướng dẫn sử dụng Axios để lấy dữ liệu từ server và xử lý lỗi hiệu quả.",
      thumbnail: "https://picsum.photos/400/250?random=5",
    },
    {
      id: 6,
      title: "Làm chủ useEffect trong React",
      author: "Khánh Linh",
      category: "ReactJS",
      date: "17/10/2025",
      content:
        "Hook useEffect giúp quản lý side effects trong React, chẳng hạn như gọi API, setTimeout, hoặc xử lý sự kiện ngoài DOM. Hiểu rõ useEffect giúp tránh bug logic.",
      thumbnail: "https://picsum.photos/400/250?random=6",
    },
    {
      id: 7,
      title: "Thiết kế giao diện với TailwindCSS",
      author: "Hoàng Nam",
      category: "UI/UX",
      date: "16/10/2025",
      content:
        "TailwindCSS là framework CSS mạnh mẽ cho phép bạn xây dựng giao diện đẹp, nhanh chóng chỉ bằng cách kết hợp các class utility.",
      thumbnail: "https://picsum.photos/400/250?random=7",
    },
    {
      id: 8,
      title: "Học cách tổ chức dự án React chuyên nghiệp",
      author: "Bảo Trung",
      category: "Best Practice",
      date: "15/10/2025",
      content:
        "Một cấu trúc dự án rõ ràng giúp bảo trì dễ dàng và mở rộng linh hoạt. Bài viết hướng dẫn cách chia component, route, và logic hợp lý trong React.",
      thumbnail: "https://picsum.photos/400/250?random=8",
    },
  ]);

  const handleAddPost = (newPost: Post) => {
    setPosts([...posts, newPost]);
  };

  const handleDeletePost = (id: number) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  const handleUpdatePost = (updatedPost: Post) => {
    setPosts(posts.map(post => post.id === updatedPost.id ? updatedPost : post));
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/posts" />} />
        <Route
          path="/posts"
          element={<PostList posts={posts} onDelete={handleDeletePost} />}
        />
        <Route path="/posts/:id" element={<PostDetail posts={posts} />} />
        <Route path="/create" element={<PostForm onSave={handleAddPost} />} />
        <Route
          path="/edit/:id"
          element={<PostForm onSave={handleUpdatePost} isEditing={true} posts={posts} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
