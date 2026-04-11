import { useAppSelector } from "@/hooks/useAppDispatch";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, PenSquare } from "lucide-react";

const Profile = () => {
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);
  const { posts } = useAppSelector((s) => s.blog);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) navigate("/login");
  }, [isAuthenticated, navigate]);

  if (!user) return null;

  const userPosts = posts.filter((p) => p.author.id === user.id);

  return (
    <div className="container max-w-2xl py-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col items-center text-center">
          <img src={user.avatar} alt={user.name} className="h-24 w-24 rounded-full object-cover ring-4 ring-border" />
          <h1 className="mt-4 font-display text-2xl font-bold text-foreground">{user.name}</h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <Mail className="h-3.5 w-3.5" /> {user.email}
          </p>
          <p className="mt-3 max-w-md text-muted-foreground">{user.bio}</p>
          <div className="mt-4 flex gap-6 text-sm">
            <div className="text-center">
              <p className="font-semibold text-foreground">{userPosts.length}</p>
              <p className="text-muted-foreground">Posts</p>
            </div>
            <div className="text-center">
              <p className="font-semibold text-foreground">{userPosts.reduce((a, p) => a + p.likes, 0)}</p>
              <p className="text-muted-foreground">Likes</p>
            </div>
          </div>
          <Button className="mt-6" onClick={() => navigate("/dashboard/new")}>
            <PenSquare className="mr-2 h-4 w-4" /> Write a post
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
