import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useAuthUser } from "@/context/useAuthUser";
import { loadPosts, savePost } from "@/utils/posts";
import { useState } from "react";
import { useParams } from "react-router-dom";

const PostCommentPage = () => {
  const { id } = useParams();
  const posts = loadPosts();
  const { user } = useAuthUser();
  const [comment, setComment] = useState("");
  const [refetchPosts, setRefetchPosts] = useState(false);
  const currentPost = posts.find((post) => post.id === Number(id));

  function handlePostComment() {
    currentPost.comments.push({
      user: { id: user.id, name: user.name },
      comment,
    });
    savePost(posts);
    setComment("");
  }
  function editComment(commentToEdit, index) {
    const newComment = prompt(
      "Edit your comment here...",
      commentToEdit.comment,
    );
    if (newComment) {
      currentPost.comments[index].comment = newComment;
      savePost(posts);
      setRefetchPosts(!refetchPosts);
    }
  }

  function handleDeleteComment(index) {
    const isOk = window.confirm(
      "Are you sure you want to delete this comment?",
    );
    if (isOk) {
      currentPost.comments.splice(index, 1);
      savePost(posts);
      setRefetchPosts(!refetchPosts);
    }
  }

  return (
    <div className="max-w-7xl px-4 mx-auto py-14">
      <h1 className="text-3xl font-medium">Post Details: #{currentPost.id}</h1>
      <div className="py-6">
        <h2 className="text-2xl">Post Title: {currentPost.title}</h2>
        <p className="text-lg text-gray-600">
          Post Content: {currentPost.content}
        </p>
      </div>
      <hr />
      <div className="my-6 space-y-4">
        <p>{currentPost.comments.length} Comments</p>
        <Textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Enter comment here..."
        />
        <Button
          disabled={comment.trim().length === 0}
          onClick={handlePostComment}
        >
          Send Comment
        </Button>

        {currentPost.comments.length > 0 ? (
          currentPost.comments.map((comment, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{comment.user.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{comment.comment}</p>
              </CardContent>
              {comment.user.id === user.id && (
                <CardFooter className="space-x-4">
                  <Button
                    variant="outline"
                    onClick={() => editComment(comment, index)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={() => handleDeleteComment(index)}
                  >
                    Delete
                  </Button>
                </CardFooter>
              )}
            </Card>
          ))
        ) : (
          <Card>
            <p className="text-center">No comments here...</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PostCommentPage;
