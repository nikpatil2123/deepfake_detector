import Button from "./Button";

const ResultsSection = ({ result, onRetry }) => {
	return (
		<div>
			<p className="result">{result.isFake ? "Fake" : "Real"} (Confidence: {result.confidence}%)</p>
			<Button text="Try Again" onClick={onRetry} />
		</div>
	);
};

export default ResultsSection;
