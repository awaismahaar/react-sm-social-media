import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { loadUsers } from "@/utils/loadUsers";
import { useAuthUser } from "@/context/useAuthUser";

const PostCard = ({ post, setCurrentEditPost, setOpen, deletePost }) => {
  const users = loadUsers();
  const userPost = users.find((user) => user.id === post.userId);
  const { user } = useAuthUser();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{userPost?.name}</CardTitle>
        <CardDescription>Post No #{post.id}</CardDescription>
        <CardAction>
          <Link to={`/posts/${post.id}`}>
            <Button variant="link">Post details</Button>
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        <h1 className="text-2xl font-medium">{post.title}</h1>
        <p className="text-lg text-gray-600">{post.content}</p>
        <p className="text-sm text-gray-600">{post.comments.length} Comments</p>
      </CardContent>
      {user.id === post.userId && (
        <CardFooter className="space-x-4">
          <Button
            variant="outline"
            onClick={() => {
              setCurrentEditPost(post);
              setOpen(true);
            }}
          >
            Edit
          </Button>
          <Button onClick={() => deletePost(post.id)} variant="destructive">
            Delete
          </Button>
        </CardFooter>
      )}
    </Card>
  );
};

export default PostCard;
