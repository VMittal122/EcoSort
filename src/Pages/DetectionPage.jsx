import { useRef, useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Camera, Upload, X, Loader2, Brain, Image as ImageIcon, Sparkles, ArrowRight } from "lucide-react";
import { AIService } from "../services/aiService";

export default function DetectionPage({
    setClassificationResult,
    setImagePreview,
    setCurrentPage
}) {
    const fileInputRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [error, setError] = useState("");
    const [dragActive, setDragActive] = useState(false);

    const handleImageUpload = (file) => {
        if (!file) return;

        // Validate file type
        if (!file.type.startsWith('image/')) {
            setError("Please upload a valid image file (PNG, JPG, GIF)");
            return;
        }

        // Validate file size (10MB limit)
        if (file.size > 10 * 1024 * 1024) {
            setError("File size must be less than 10MB");
            return;
        }

        setImageFile(file);
        setError("");
        
        const reader = new FileReader();
        reader.onloadend = () => {
            setPreview(reader.result);
            setImagePreview(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleFileInput = (e) => {
        const file = e.target.files[0];
        handleImageUpload(file);
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleImageUpload(e.dataTransfer.files[0]);
        }
    };

    const handleImageSubmit = async () => {
        if (!imageFile) {
            setError("Please upload an image first");
            return;
        }

        setLoading(true);
        setError("");
        
        try {
            const result = await AIService.classifyWaste(imageFile);
            setClassificationResult(result);
            setCurrentPage("results");
        } catch (err) {
            setError("Failed to classify waste item. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const clearImage = () => {
        setImageFile(null);
        setPreview(null);
        setImagePreview(null);
        setError("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <main className="container mx-auto px-4 py-12">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <Badge variant="secondary" className="mb-4">
                        <Sparkles className="h-3 w-3 mr-1" />
                        AI-Powered Image Analysis
                    </Badge>
                    <h1 className="text-4xl font-bold mb-4">Upload & Classify</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Simply upload a clear photo of your waste item and our AI will instantly classify it
                        and provide detailed environmental impact information.
                    </p>
                </div>

                {/* Main Upload Area */}
                <Card className="mb-8">
                    <CardContent className="p-8">
                        <input
                            type="file"
                            accept="image/*"
                            ref={fileInputRef}
                            onChange={handleFileInput}
                            className="hidden"
                        />
                        
                        {preview ? (
                            <div className="space-y-6">
                                <div className="relative group">
                                    <img 
                                        src={preview} 
                                        alt="Uploaded waste item" 
                                        className="w-full h-80 object-cover rounded-lg border shadow-lg"
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                                        <Button
                                            variant="destructive"
                                            size="lg"
                                            onClick={clearImage}
                                            className="opacity-100"
                                        >
                                            <X className="h-4 w-4 mr-2" />
                                            Remove Image
                                        </Button>
                                    </div>
                                </div>

                                <div className="text-center">
                                    <Button 
                                        onClick={handleImageSubmit}
                                        disabled={loading}
                                        size="lg"
                                        className="px-8 py-6 text-lg"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                                                AI is analyzing your image...
                                            </>
                                        ) : (
                                            <>
                                                <Brain className="h-5 w-5 mr-2" />
                                                Analyze with AI
                                                <ArrowRight className="h-5 w-5 ml-2" />
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </div>
                        ) : (
                            <div 
                                className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200 ${
                                    dragActive 
                                        ? 'border-primary bg-primary/5 scale-105' 
                                        : 'border-muted-foreground/25 hover:border-primary/50 hover:bg-muted/50'
                                }`}
                                onClick={() => fileInputRef.current?.click()}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                            >
                                <div className="space-y-4">
                                    <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                                        <Camera className="h-10 w-10 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold mb-2">
                                            {dragActive ? "Drop your image here" : "Upload a waste item photo"}
                                        </h3>
                                        <p className="text-muted-foreground mb-4">
                                            Drag and drop an image here, or click to browse
                                        </p>
                                        <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                                            <span>PNG</span>
                                            <span>•</span>
                                            <span>JPG</span>
                                            <span>•</span>
                                            <span>GIF</span>
                                            <span>•</span>
                                            <span>Max 10MB</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {error && (
                    <Alert variant="destructive" className="mb-8">
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {/* Tips Section */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <ImageIcon className="h-5 w-5 mr-2" />
                            Tips for Best Results
                        </CardTitle>
                        <CardDescription>
                            Follow these guidelines to get the most accurate AI classification
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <h4 className="font-semibold text-green-600">✅ Do This</h4>
                                <ul className="space-y-2 text-sm">
                                    <li className="flex items-start space-x-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                        <span>Use good, natural lighting</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                        <span>Keep the item in focus and clear</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                        <span>Show the item from a good angle</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                                        <span>Include any labels or markings</span>
                                    </li>
                                </ul>
                            </div>
                            <div className="space-y-4">
                                <h4 className="font-semibold text-red-600">❌ Avoid This</h4>
                                <ul className="space-y-2 text-sm">
                                    <li className="flex items-start space-x-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                                        <span>Blurry or dark photos</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                                        <span>Multiple items in one photo</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                                        <span>Items that are too small to see</span>
                                    </li>
                                    <li className="flex items-start space-x-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0" />
                                        <span>Heavily damaged or dirty items</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
