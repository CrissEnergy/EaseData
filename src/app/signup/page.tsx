
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Logo } from "@/components/logo";
import { useState } from "react";
import { useAuth, useFirestore, setDocumentNonBlocking } from "@/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { doc } from "firebase/firestore";

export default function SignupPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const handleSignup = () => {
    if (!firestore || !auth) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Firebase services are not available. Please try again later.",
        });
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        // Update profile
        updateProfile(user, { displayName: name }).then(() => {
          // Create user profile in Firestore
          const userProfileRef = doc(firestore, 'userProfiles', user.uid);
          setDocumentNonBlocking(userProfileRef, {
            id: user.uid,
            userId: user.uid,
            fullName: name,
            email: user.email,
            phone: phone,
          }, { merge: true });

          // Create user wallet in Firestore
          const walletRef = doc(firestore, 'users', user.uid, 'wallet', user.uid);
          setDocumentNonBlocking(walletRef, {
            balance: 0,
            currency: 'GHS',
            userId: user.uid,
          }, { merge: true });


          toast({
            title: "Account Created",
            description: "You have been successfully signed up!",
          });
          router.push('/');
        });
      })
      .catch((error) => {
        toast({
          variant: "destructive",
          title: "Signup Failed",
          description: error.message,
        });
      });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-royal-indigo via-purple-900 to-warm-coral p-4">
      <Card className="w-full max-w-sm glass-card animate-in fade-in zoom-in-95">
        <CardHeader className="text-center">
           <div className="mb-4 flex justify-center">
            <Logo />
          </div>
          <CardTitle className="text-2xl">Create an Account</CardTitle>
          <CardDescription>Join EasePlug and start shopping with convenience.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
           <div className="grid gap-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="Akwasi Owusu" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
           <div className="grid gap-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" placeholder="+233 12 345 6789" required value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" onClick={handleSignup}>Create Account</Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="underline font-medium text-primary hover:text-primary/80">
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
