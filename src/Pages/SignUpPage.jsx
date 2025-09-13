import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { ArrowLeft, User, Mail } from "lucide-react";

export default function SignUpPage({ setCurrentPage, setUser }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSignup = (e) => {
        e.preventDefault();
        setUser({ name, email });
        setCurrentPage("home");
    };

    return (
        <main className="container mx-auto px-4 py-12">
            <div className="max-w-md mx-auto">
                <div className="mb-8">
                    <Button 
                        variant="ghost" 
                        onClick={() => setCurrentPage("home")}
                        className="mb-4"
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Home
                    </Button>
                </div>

                <Card>
                    <CardHeader className="text-center">
                        <CardTitle className="text-2xl">Create Account</CardTitle>
                        <CardDescription>
                            Join EcoSort and start making smarter waste disposal decisions
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSignup} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        type="text"
                                        placeholder="Enter your full name"
                                        className="pl-10"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="pl-10"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <Button type="submit" className="w-full">
                                Create Account
                            </Button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-muted-foreground">
                                Already have an account?{" "}
                                <Button 
                                    variant="link" 
                                    className="p-0 h-auto"
                                    onClick={() => setCurrentPage("login")}
                                >
                                    Sign in
                                </Button>
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
