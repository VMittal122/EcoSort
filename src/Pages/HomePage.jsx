import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Recycle, Leaf, Trash2, Camera, Brain, Zap, Shield, Globe } from "lucide-react";

export default function HomePage({ setCurrentPage }) {
    const features = [
        {
            icon: Camera,
            title: "Image Recognition",
            description: "Upload photos of waste items for instant AI-powered classification"
        },
        {
            icon: Brain,
            title: "Smart Analysis",
            description: "Advanced AI analyzes images to identify materials and classify waste accurately"
        },
        {
            icon: Zap,
            title: "Real-time Results",
            description: "Get instant results with detailed environmental impact information"
        },
        {
            icon: Shield,
            title: "Expert Tips",
            description: "Receive professional disposal guidance and eco-friendly recommendations"
        }
    ];

    const categories = [
        {
            icon: Recycle,
            title: "Recyclable",
            description: "Items that can be processed into new products",
            color: "text-blue-600",
            bgColor: "bg-blue-50",
            count: "60% of waste"
        },
        {
            icon: Leaf,
            title: "Compostable",
            description: "Organic materials that enrich soil naturally",
            color: "text-green-600",
            bgColor: "bg-green-50",
            count: "30% of waste"
        },
        {
            icon: Trash2,
            title: "General Waste",
            description: "Items that must go to landfill or special disposal",
            color: "text-red-600",
            bgColor: "bg-red-50",
            count: "10% of waste"
        }
    ];

    return (
        <main className="flex-1">
            {/* Hero Section */}
            <section className="relative py-20 px-4">
                <div className="container mx-auto text-center">
                    <Badge variant="secondary" className="mb-4">
                        <Zap className="h-3 w-3 mr-1" />
                        AI-Powered Waste Classification
                    </Badge>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                        Sort Waste Smarter with{" "}
                        <span className="text-primary">AI</span>
                </h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                        Simply upload a clear photo of your waste item and our advanced AI will instantly
                        classify it as recyclable, compostable, or trash. Get detailed environmental impact
                        information and expert disposal tips.
                    </p>
                    <div className="flex justify-center">
                        <Button 
                            size="lg" 
                            onClick={() => setCurrentPage("detection")}
                            className="text-lg px-8 py-6"
                        >
                            <Camera className="h-5 w-5 mr-2" />
                            Upload & Classify
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4 bg-muted/50">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">How It Works</h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Our AI-powered system makes waste classification simple and accurate
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <Card key={index} className="text-center">
                                <CardHeader>
                                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                                        <feature.icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>{feature.description}</CardDescription>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-20 px-4">
                <div className="container mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Waste Categories</h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Understanding different waste types helps you make better disposal decisions
                        </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {categories.map((category, index) => (
                            <Card key={index} className="relative overflow-hidden">
                                <CardHeader>
                                    <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${category.bgColor}`}>
                                        <category.icon className={`h-8 w-8 ${category.color}`} />
                                    </div>
                                    <CardTitle className="text-center text-xl">{category.title}</CardTitle>
                                    <Badge variant="outline" className="w-fit mx-auto">
                                        {category.count}
                                    </Badge>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-center">
                                        {category.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-primary text-primary-foreground">
                <div className="container mx-auto text-center">
                    <div className="flex items-center justify-center mb-6">
                        <Globe className="h-8 w-8 mr-3" />
                        <h2 className="text-3xl font-bold">Ready to Make a Difference?</h2>
                    </div>
                    <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                        Join thousands of users who are making smarter waste disposal decisions
                        and reducing their environmental impact every day.
                    </p>
                    <Button 
                        size="lg" 
                        variant="secondary"
                    onClick={() => setCurrentPage("detection")}
                        className="text-lg px-8 py-6"
                >
                        Start Classifying Now
                    </Button>
                </div>
            </section>
        </main>
    );
}
