import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import { saveUsers } from "@/utils/saveUser";
import { loadUsers } from "@/utils/loadUsers";

export function RegisterForm({ className, ...props }) {
  const navigate = useNavigate();
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleChange(e) {
    setData({
      ...data,
      [e.target.id]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const users = loadUsers();
    if (!data.name.trim() && !data.email.trim() && !data.password.trim()) {
      toast.error("All fields are required");
    } else if (data.password.length < 6) {
      toast.error("Password must be 6 chars long");
    } else if (users.find((u) => u.email === data.email)) {
      toast.error("Email already registered.");
    } else {
      const user = { id: Date.now(), ...data };
      saveUsers([...users, user]);
      toast.success("User created successfully!");
      setData({
        name: "",
        email: "",
        password: "",
      });
      navigate("/auth/login");
    }
  }
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create Account</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Full Name</FieldLabel>
                <Input
                  value={data.name}
                  onChange={handleChange}
                  id="name"
                  type="text"
                  placeholder="Ali Ahmed"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  value={data.email}
                  onChange={handleChange}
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
                <Button type="submit">Register</Button>
                <FieldDescription className="text-center">
                  If already have an account?{" "}
                  <Link to="/auth/login">Login</Link>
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
