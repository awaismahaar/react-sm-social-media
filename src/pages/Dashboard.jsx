import { Button } from "@/components/ui/button";
import PostModal from "@/components/PostModal";
import { POST_KEY, SESSION_KEY } from "@/constants/constants";
import { useAuthUser } from "@/context/useAuthUser";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import PostCard from "@/components/PostCard";
import { useState } from "react";
import { deletePosts } from "@/utils/posts";

const Dashboard = () => {
  const { user } = useAuthUser();
  const [allPosts, setAllPosts] = useState(
    JSON.parse(localStorage.getItem(POST_KEY)) || [],
  );
  const [open, setOpen] = useState(false);
  const [currentEditPost, setCurrentEditPost] = useState(null);
  const navigate = useNavigate();
  async function handleLogout() {
    localStorage.removeItem(SESSION_KEY);
    toast.success("Logout successfully!");
    navigate("/auth/login");
  }

  function deletePost(id) {
    const newPosts = deletePosts(id);
    setAllPosts(newPosts);
    toast.success("Post deleted successfully!");
  }

  return (
    <div className="max-w-7xl px-4 mx-auto flex flex-col items-center gap-12 py-12">
      <h1 className="text-5xl font-semibold">User profile</h1>
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">Name: {user.name}</h1>
        <h2 className="text-2xl font-semibold">Email: {user.email}</h2>
        <div className="flex gap-2 justify-between">
          <Button variant="destructive" onClick={handleLogout}>
            Logout
          </Button>
          <PostModal
            open={open}
            setOpen={setOpen}
            setAllPosts={setAllPosts}
            currentEditPost={currentEditPost}
            setCurrentEditPost={setCurrentEditPost}
          />
        </div>
      </div>
      <div className="py-6 max-w-5xl space-y-4 w-full">
        <h2 className="text-3xl text-gray-800">All Posts</h2>

        {allPosts.length > 0 ? (
          allPosts.map((post) => (
            <PostCard
              key={post.id}
              setOpen={setOpen}
              post={post}
              setCurrentEditPost={setCurrentEditPost}
              deletePost={deletePost}
            />
          ))
        ) : (
          <p className="text-center text-sm text-gray-600">
            No posts available
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
