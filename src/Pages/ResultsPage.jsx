import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Recycle, Leaf, Trash2, ArrowLeft, RotateCcw, CheckCircle, AlertTriangle, Info } from "lucide-react";

export default function ResultsPage({ classificationResult, imagePreview, setCurrentPage, resetForm }) {
    if (!classificationResult) {
        return (
            <main className="container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto text-center">
                    <Alert>
                        <Info className="h-4 w-4" />
                        <AlertDescription>
                            No results yet. Try uploading an image or describing an item first.
                        </AlertDescription>
                    </Alert>
                    <Button 
                        onClick={() => setCurrentPage("detection")}
                        className="mt-6"
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Go to Detection
                    </Button>
                </div>
            </main>
        );
    }

    const { category, confidence, reasoning, environmentalImpact, disposalTips } = classificationResult;
    
    const getCategoryInfo = (category) => {
        switch (category) {
            case "RECYCLABLE":
                return {
                    icon: Recycle,
                    color: "text-blue-600",
                    bgColor: "bg-blue-50",
                    borderColor: "border-blue-200",
                    badgeVariant: "default",
                    title: "Recyclable",
                    description: "This item can be processed into new products"
                };
            case "COMPOSTABLE":
                return {
                    icon: Leaf,
                    color: "text-green-600",
                    bgColor: "bg-green-50",
                    borderColor: "border-green-200",
                    badgeVariant: "secondary",
                    title: "Compostable",
                    description: "This organic material can enrich soil naturally"
                };
            case "TRASH":
                return {
                    icon: Trash2,
                    color: "text-red-600",
                    bgColor: "bg-red-50",
                    borderColor: "border-red-200",
                    badgeVariant: "destructive",
                    title: "General Waste",
                    description: "This item must go to landfill or special disposal"
                };
            default:
                return {
                    icon: AlertTriangle,
                    color: "text-gray-600",
                    bgColor: "bg-gray-50",
                    borderColor: "border-gray-200",
                    badgeVariant: "outline",
                    title: "Unknown",
                    description: "Unable to classify this item"
                };
        }
    };

    const categoryInfo = getCategoryInfo(category);
    const Icon = categoryInfo.icon;

    return (
        <main className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <Button 
                        variant="outline" 
                        onClick={() => setCurrentPage("detection")}
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Detection
                    </Button>
                    <Button 
                        variant="outline"
                        onClick={() => {
                            resetForm();
                            setCurrentPage("detection");
                        }}
                    >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Try Another Item
                    </Button>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Result Card */}
                    <div className="lg:col-span-2 space-y-6">
                        <Card className={`${categoryInfo.borderColor} border-2`}>
                            <CardHeader>
                                <div className="flex items-center space-x-4">
                                    <div className={`p-4 rounded-full ${categoryInfo.bgColor}`}>
                                        <Icon className={`h-8 w-8 ${categoryInfo.color}`} />
                                    </div>
                                    <div>
                                        <CardTitle className="text-2xl">{categoryInfo.title}</CardTitle>
                                        <CardDescription className="text-base">
                                            {categoryInfo.description}
                                        </CardDescription>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">Confidence Level</span>
                                        <Badge variant={categoryInfo.badgeVariant}>
                                            {confidence}%
                                        </Badge>
                                    </div>
                                    
                                    {reasoning && (
                                        <div>
                                            <h4 className="font-medium mb-2">AI Reasoning</h4>
                                            <p className="text-sm text-muted-foreground">{reasoning}</p>
                                        </div>
                                    )}

                                    {imagePreview && (
                                        <div>
                                            <h4 className="font-medium mb-2">Uploaded Image</h4>
                                            <img 
                                                src={imagePreview} 
                                                alt="Uploaded item" 
                                                className="w-32 h-32 object-cover rounded-lg border"
                                            />
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Environmental Impact */}
                        {environmentalImpact && (
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <CheckCircle className="h-5 w-5 mr-2 text-green-600" />
                                        Environmental Impact
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        {Object.entries(environmentalImpact).map(([key, value]) => (
                                            <div key={key} className="space-y-1">
                                                <h4 className="font-medium text-sm capitalize">
                                                    {key.replace(/([A-Z])/g, " $1").trim()}
                                                </h4>
                                                <p className="text-sm text-muted-foreground">{value}</p>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Disposal Tips */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Disposal Tips</CardTitle>
                                <CardDescription>
                                    Follow these guidelines for proper disposal
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-3">
                                    {disposalTips?.map((tip, index) => (
                                        <li key={index} className="flex items-start space-x-2">
                                            <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                                            <span className="text-sm">{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>

                        {/* Quick Actions */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Actions</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Button 
                                    className="w-full" 
                                    variant="outline"
                                    onClick={() => setCurrentPage("detection")}
                                >
                                    Classify Another Item
                                </Button>
                                <Button 
                                    className="w-full" 
                                    variant="outline"
                                    onClick={() => setCurrentPage("home")}
                                >
                                    Back to Home
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Category Info */}
                        <Card>
                            <CardHeader>
                                <CardTitle>About {categoryInfo.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    <div className="flex items-center space-x-2">
                                        <Icon className={`h-4 w-4 ${categoryInfo.color}`} />
                                        <span className="text-sm font-medium">{categoryInfo.title}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {categoryInfo.description}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </main>
    );
}
