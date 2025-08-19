import { useState } from "react";
import UploadSection from "../components/UploadSection";
import ResultsSection from "../components/ResultsSection";
import Loader from "../components/Loader";

const Home = () => {
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState(null);
	const [error, setError] = useState(null);

	const handleUpload = async (file) => {
		if (!file) {
			setError("Please select a file");
			return;
		}

		setLoading(true);
		setError(null);

		try {
			const formData = new FormData();
			formData.append('image', file);

			const response = await fetch('http://localhost:5000/api/detect', {
				method: 'POST',
				body: formData,
			});

			if (!response.ok) {
				throw new Error('Failed to analyze image');
			}

			const data = await response.json();
			setResult(data);
		} catch (err) {
			setError(err.message || 'An error occurred while analyzing the image');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="container">
			<h1>AI-Based Deepfake Detection System</h1>
			{error && <div className="error">{error}</div>}
			{loading ? <Loader /> : result ? <ResultsSection result={result} onRetry={() => setResult(null)} /> : <UploadSection onUpload={handleUpload} />}
		</div>
	);
};

export default Home;
