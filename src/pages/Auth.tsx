import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Auth = () => {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-4 overflow-hidden">
      {/* Background Image - Matches your overall site design */}
      <div className="absolute inset-0 z-0">
        <img 
          src="pasted-image-2026-03-15T17-50-40-197Z-2.jpeg" 
          alt="Watamu Background" 
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[3px]" />
      </div>

      {/* Back Arrow - Floating top left */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 z-20 glass p-3 rounded-full text-white hover:bg-[#FF7F50] transition-all"
      >
        <ArrowLeft size={20} />
      </Link>

      <Card className="relative z-10 w-full max-w-md glass border-white/20 shadow-2xl rounded-[2.5rem] overflow-hidden">
        <CardHeader className="pt-10 pb-6 text-center">
          <CardTitle className="text-4xl font-black text-white tracking-tighter uppercase mb-2">
            Karibu <span className="text-[#FF7F50]">Watamu</span>
          </CardTitle>
          <CardDescription className="text-white/70 font-medium tracking-wide uppercase text-[10px]">
            Partner Portal Access
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-6 px-8">
          {/* Google Sign In - Styled like a premium button */}
<Button 
  variant="outline" 
  className="w-full h-14 bg-white/10 border-white/20 text-white hover:bg-white/20 flex items-center justify-center gap-3 rounded-2xl transition-all group"
>
  <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
  <span className="font-bold text-sm tracking-tight text-white">Continue with Google</span>
</Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-white/10" /></div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold text-white/40">
              <span className="bg-transparent px-2">Or Email</span>
            </div>
          </div>

          <div className="grid gap-3">
            <Input 
              type="email" 
              placeholder="Email" 
              className="h-12 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl focus:border-[#FF7F50] transition-all" 
            />
            <Input 
              type="password" 
              placeholder="Password" 
              className="h-12 bg-white/5 border-white/10 text-white placeholder:text-white/30 rounded-xl focus:border-[#FF7F50] transition-all" 
            />
          </div>

          <Button className="w-full h-14 bg-[#FF7F50] hover:bg-[#ff8f66] text-white font-black rounded-2xl shadow-xl shadow-orange-900/20 transition-all active:scale-95">
            LOG IN
          </Button>
        </CardContent>

        <CardFooter className="pb-10 pt-4">
          <p className="text-[9px] text-center w-full text-white/30 uppercase tracking-[0.3em] font-black">
            Premium Coastal Directory
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Auth;