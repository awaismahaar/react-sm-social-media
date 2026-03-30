import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { axiosInstance } from "@/lib/axios";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Textarea } from "./ui/textarea";
import { useAuthUser } from "@/context/useAuthUser";
import { editPost, loadPosts, savePost } from "@/utils/posts";

function PostModal({
  open,
  setOpen,
  setAllPosts,
  currentEditPost,
  setCurrentEditPost,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuthUser();
  const [data, setData] = useState({
    title: currentEditPost ? currentEditPost.title : "",
    content: currentEditPost ? currentEditPost.content : "",
  });

  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  useEffect(() => {
    setData({
      title: currentEditPost ? currentEditPost.title : "",
      content: currentEditPost ? currentEditPost.content : "",
    });
  }, [currentEditPost, open]);

  function handleDialogChange(isOpen) {
    if (!isOpen) {
      setCurrentEditPost(null);
    }
    setOpen(isOpen);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (currentEditPost) {
      const newPosts = editPost(currentEditPost.id, data);
      setAllPosts(newPosts)
      toast.success("Post updated successfully!");
      setOpen(false);
      setCurrentEditPost(null);
      return;
    }
    setIsLoading(true);
    try {
      const res = await axiosInstance.post("/posts", data);
      if (res.data) {
        const posts = loadPosts();
        savePost([
          ...posts,
          { ...res.data, id: Date.now(), userId: user.id, comments: [] },
        ]);
        setAllPosts((prev) => [
          ...prev,
          { ...res.data, id: Date.now(), userId: user.id, comments: [] },
        ]);
        toast.success("Post created successfully!");
        setOpen(false);
      }
    } catch (error) {
      toast.error(
        error.response.data.message || "Error occur when post create",
      );
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogTrigger asChild>
        <Button>Create Post</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{currentEditPost ? "Edit" : "New"} Post</DialogTitle>
          </DialogHeader>
          <FieldGroup className="py-6">
            <Field>
              <Label htmlFor="title">Post Title</Label>
              <Input
                value={data.title}
                onChange={handleChange}
                id="title"
                name="title"
              />
            </Field>
            <Field>
              <Label htmlFor="content">Content</Label>
              <Textarea
                value={data.content}
                onChange={handleChange}
                id="content"
                name="content"
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button
              disabled={(data.title === "" && data.content === "") || isLoading}
              type="submit"
            >
              {isLoading
                ? "Please wait..."
                : currentEditPost
                  ? "Edit Post"
                  : "Create Post"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default PostModal;
