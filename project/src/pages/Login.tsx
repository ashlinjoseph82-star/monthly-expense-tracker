import { useState } from "react";
import { supabase } from "../lib/supabase";
import logo from "../assets/fintrack-logo.png";
import hero from "../assets/login-hero.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (!email || !password) {
        throw new Error("Email and password are required");
      }

      if (isSignup) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });
        if (error) throw error;

        setMessage("Account created successfully. Please sign in.");
        setIsSignup(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loginWithMagicLink = async () => {
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (!email) throw new Error("Enter your email");

      const { error } = await supabase.auth.signInWithOtp({ email });
      if (error) throw error;

      setMessage("Magic link sent! Check your email.");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loginWithGoogle = async () => {
    setError(null);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });
    if (error) setError(error.message);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[25fr_75fr]">

      {/* ================= LEFT : LOGIN (25%) ================= */}
      <div className="flex items-center justify-center bg-white px-8">
        <div className="w-full max-w-sm">

          <img src={logo} alt="Fintrack" className="w-28 mb-6" />

          <h2 className="text-2xl font-bold mb-2">
            {isSignup
              ? "Create your FinTrack Account"
              : "Sign in to your FinTrack Account"}
          </h2>

          <p className="text-gray-500 mb-6">
            Manage your expenses smarter
          </p>

          <input
            type="email"
            placeholder="Email"
            className="w-full border px-4 py-3 rounded mb-3 focus:ring-2 focus:ring-teal-500 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border px-4 py-3 rounded mb-3 focus:ring-2 focus:ring-teal-500 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="text-red-600 text-sm mb-3">{error}</p>}
          {message && <p className="text-green-600 text-sm mb-3">{message}</p>}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white py-3 rounded mb-3 disabled:opacity-50"
          >
            {loading
              ? "Please wait..."
              : isSignup
              ? "Create Account"
              : "Sign In"}
          </button>

          <button
            onClick={loginWithMagicLink}
            disabled={loading}
            className="w-full bg-gray-900 text-white py-3 rounded mb-4"
          >
            Login with Magic Link
          </button>

          <button
            onClick={loginWithGoogle}
            className="w-full border py-3 rounded mb-6 hover:bg-gray-50"
          >
            Continue with Google
          </button>

          <p className="text-sm text-center">
            {isSignup ? "Already have an account?" : "Don’t have an account?"}
            <button
              onClick={() => {
                setIsSignup(!isSignup);
                setError(null);
                setMessage(null);
              }}
              className="ml-1 text-teal-600 font-medium"
            >
              {isSignup ? "Sign In" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>

      {/* ================= RIGHT : HERO (75%) ================= */}
      <div className="hidden md:block bg-black">
        <img
          src={hero}
          alt="FinTrack Hero"
          className="w-full h-full object-contain"
        />
      </div>

    </div>
  );
}
