import { signIn } from "@/auth";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function LoginPage() {
  const session = await auth()

  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-sm space-y-6 rounded-2xl border bg-white p-8 shadow-lg">
        
        {/* হেডার - এটি এখন লগইন এবং সাইনআপ উভয়ের জন্য কাজ করবে */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-tight">Welcome to EDUS.BD</h1>
          <p className="text-sm text-gray-500">Sign in or create an account to continue</p>
        </div>


        {/* Google Action */}
        <form
          action={async () => {
            "use server";
            // অটোমেটিক সাইনআপ/লগইন লজিক এখানেই কাজ করবে
            await signIn("google", { redirectTo: "/dashboard" });
          }}
        >
          <Button 
            className="w-full flex items-center gap-2" 
            type="submit" 
            variant="outline"
          >
            <FcGoogle className="w-5 h-5" />
            Continue with Google
          </Button>
        </form>

        {/* ইনফরমেশনাল টেক্সট - ইউজারকে আশ্বস্ত করা */}
        <div className="text-center text-xs text-gray-400">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </div>
      </div>
    </div>
  );
}