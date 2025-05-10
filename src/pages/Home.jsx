import { useState } from "react";
import UploadSection from "../components/UploadSection";
import ResultsSection from "../components/ResultsSection";
import Loader from "../components/Loader";

const Home = () => {
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState(null);

	const handleUpload = (file) => {
		setLoading(true);

		setTimeout(() => {
			const isFake = Math.random() < 0.5;
			const confidence = (Math.random() * (99 - 70) + 70).toFixed(2);
			setResult({ isFake, confidence });
			setLoading(false);
		}, 2000);
	};

	return (
		<div className="container">
			<h1>AI-Based Deepfake Detection System</h1>
			{loading ? <Loader /> : result ? <ResultsSection result={result} onRetry={() => setResult(null)} /> : <UploadSection onUpload={handleUpload} />}
		</div>
	);
};

export default Home;
