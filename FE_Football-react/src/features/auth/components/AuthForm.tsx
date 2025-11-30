import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { FaFutbol, FaEnvelope, FaLock } from "react-icons/fa";
import { GiSoccerBall } from "react-icons/gi";
import { authApi } from "@/lib/api";

export const AuthForm = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.authenticate(email, password);
      
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("authToken", response.token);
      localStorage.setItem("userId", response.user.id);
      localStorage.setItem("userEmail", email);
      
      toast.success(`Welcome ${email}!`, {
        duration: 3000,
      });
      
      navigate("/team");
    } catch (error) {
      toast.error("Authentication failed. Please check your credentials.");
      console.error("Auth error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md border-2 border-primary/20 shadow-2xl bg-gradient-to-br from-card to-card/50">
      <CardHeader className="space-y-4 pb-8">
        <div className="mx-auto bg-primary/10 p-6 rounded-full ring-4 ring-primary/20">
          <GiSoccerBall className="w-16 h-16 text-primary" />
        </div>
        <CardTitle className="text-3xl font-bold text-center">
          Fantasy Football Manager
        </CardTitle>
        <p className="text-center text-muted-foreground">
          Sign in to manage your team
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAuth} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <FaEnvelope className="text-primary" />
              Email
            </label>
            <Input
              type="email"
              placeholder="coach@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-2 focus:border-primary"
              disabled={loading}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <FaLock className="text-primary" />
              Password
            </label>
            <Input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-2 focus:border-primary"
              disabled={loading}
            />
          </div>
          <Button 
            type="submit" 
            className="w-full shadow-lg hover:scale-105 transition-transform" 
            size="lg"
            disabled={loading}
          >
            {loading ? (
              <>
                <FaFutbol className="mr-2 animate-spin" />
                Signing In...
              </>
            ) : (
              <>
                <GiSoccerBall className="mr-2" />
                Sign In
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
