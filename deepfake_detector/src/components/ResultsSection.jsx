import Button from "./Button";

const ResultsSection = ({ result, onRetry }) => {
	const isFake = result.isFake;
	const confidence = result.confidence;
	
	return (
		<div className="results-section">
			<div className={`result-card ${isFake ? 'fake' : 'real'}`}>
				<div className="result-icon">
					{isFake ? (
						<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
							<circle cx="12" cy="12" r="10"/>
							<line x1="15" y1="9" x2="9" y2="15"/>
							<line x1="9" y1="9" x2="15" y2="15"/>
						</svg>
					) : (
						<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
							<polyline points="20,6 9,17 4,12"/>
						</svg>
					)}
				</div>
				<h2 className="result-title">
					{isFake ? "Deepfake Detected" : "Authentic Image"}
				</h2>
				<p className="result-confidence">
					Confidence: {confidence}%
				</p>
				<div className="confidence-bar">
					<div 
						className="confidence-fill" 
						style={{ width: `${confidence}%` }}
					></div>
				</div>
			</div>
			<Button text="Analyze Another Image" onClick={onRetry} />
		</div>
	);
};

export default ResultsSection;
