import { useState } from "react";
import Header from "./components/header";
import HomePage from "./Pages/HomePage";
import LoginPage from "./Pages/LoginPage";
import SignUpPage from "./Pages/SignUpPage";
import DetectionPage from "./Pages/DetectionPage";
import ResultsPage from "./Pages/ResultsPage";

function App() {
    const [currentPage, setCurrentPage] = useState("home");
    const [user, setUser] = useState(null);
    const [classificationResult, setClassificationResult] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    const resetForm = () => {
        setClassificationResult(null);
        setImagePreview(null);
    };

    const pageProps = {
        setCurrentPage,
        user,
        setUser,
        classificationResult,
        setClassificationResult,
        imagePreview,
        setImagePreview,
        resetForm
    };

    return (
        <div className="min-h-screen bg-background">
            {["home", "detection", "results"].includes(currentPage) && (
                <Header setCurrentPage={setCurrentPage} user={user} setUser={setUser} />
            )}
            {currentPage === "home" && <HomePage {...pageProps} />}
            {currentPage === "login" && <LoginPage {...pageProps} />}
            {currentPage === "signup" && <SignUpPage {...pageProps} />}
            {currentPage === "detection" && <DetectionPage {...pageProps} />}
            {currentPage === "results" && <ResultsPage {...pageProps} />}
        </div>
    );
}

export default App;
