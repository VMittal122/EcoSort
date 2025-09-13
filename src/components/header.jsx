import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Recycle, User, LogOut } from "lucide-react";

export default function Header({ setCurrentPage, user, setUser }) {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                            <Recycle className="h-4 w-4 text-primary-foreground" />
                        </div>
                        <span className="text-xl font-bold">EcoSort</span>
                    </div>
                    <Badge variant="secondary" className="hidden sm:inline-flex">
                        AI-Powered
                    </Badge>
                </div>
                
                <nav className="hidden md:flex items-center space-x-6">
                    <Button 
                        variant="ghost" 
                        onClick={() => setCurrentPage("home")}
                        className="text-sm font-medium"
                    >
                        Home
                    </Button>
                    <Button 
                        variant="ghost" 
                        onClick={() => setCurrentPage("detection")}
                        className="text-sm font-medium"
                    >
                        AI Detection
                    </Button>
                    <Button 
                        variant="ghost" 
                        onClick={() => setCurrentPage("results")}
                        className="text-sm font-medium"
                    >
                        Results
                    </Button>
                </nav>

                <div className="flex items-center space-x-4">
                    {user ? (
                        <div className="flex items-center space-x-3">
                            <div className="flex items-center space-x-2">
                                <User className="h-4 w-4" />
                                <span className="text-sm font-medium">{user.name}</span>
                            </div>
                            <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => setUser(null)}
                                className="text-muted-foreground hover:text-destructive"
                            >
                                <LogOut className="h-4 w-4 mr-2" />
                                Logout
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center space-x-2">
                            <Button 
                                variant="ghost" 
                                onClick={() => setCurrentPage("login")}
                                size="sm"
                            >
                                Login
                            </Button>
                            <Button 
                                onClick={() => setCurrentPage("signup")}
                                size="sm"
                            >
                                Sign Up
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
