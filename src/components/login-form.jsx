import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useState } from "react";
import { loadUsers } from "@/utils/loadUsers";
import { saveSession } from "@/utils/saveSession";

export function LoginForm({ className, ...props }) {
  const navigate = useNavigate();
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  function handleChange(e) {
    setData({
      ...data,
      [e.target.id]: e.target.value,
    });
    // console.log(data);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const users = loadUsers();
    if (!data.email.trim() && !data.password.trim()) {
      toast.error("All fields are required");
    } else if (data.password.length < 6) {
      toast.error("Password must be 6 chars long");
    } else if (
      users.find((u) => u.email !== data.email && u.password !== data.password)
    ) {
      toast.error("Invalid credentials.");
    } else {
      const user = users.find(
        (u) => u.email === data.email && u.password === data.password,
      );
      if (!user) {
        toast.error("Invalid credentials.");
        return;
      }
      saveSession(user);
      toast.success("User logged in successfully!");
      setData({
        email: "",
        password: "",
      });
      navigate("/");
    }
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>Login with your email and password</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  value={data.email}
                  onChange={handleChange}
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  value={data.password}
                  onChange={handleChange}
                  id="password"
                  type="password"
                  required
                />
              </Field>
              <Field>
                <Button type="submit">Login</Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account?{" "}
                  <Link to="/auth/register">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
