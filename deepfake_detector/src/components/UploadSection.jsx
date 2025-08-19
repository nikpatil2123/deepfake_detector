import { useState } from "react";
import Button from "./Button";

const UploadSection = ({ onUpload }) => {
	const [file, setFile] = useState(null);
	const [dragActive, setDragActive] = useState(false);

	const handleFileChange = (event) => {
		const selectedFile = event.target.files[0];
		if (selectedFile && selectedFile.type.startsWith('image/')) {
			setFile(selectedFile);
		}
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
			const droppedFile = e.dataTransfer.files[0];
			if (droppedFile.type.startsWith('image/')) {
				setFile(droppedFile);
			}
		}
	};

	return (
		<div className="upload-section">
			<div 
				className={`upload-area ${dragActive ? 'drag-active' : ''}`}
				onDragEnter={handleDrag}
				onDragLeave={handleDrag}
				onDragOver={handleDrag}
				onDrop={handleDrop}
			>
				<input 
					type="file" 
					accept="image/*" 
					onChange={handleFileChange}
					id="file-input"
					style={{ display: 'none' }}
				/>
				<label htmlFor="file-input" className="upload-label">
					<div className="upload-content">
						<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
							<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
							<polyline points="7,10 12,15 17,10"/>
							<line x1="12" y1="15" x2="12" y2="3"/>
						</svg>
						<p>Click to upload or drag and drop</p>
						<p className="file-types">Supports: JPG, PNG, GIF, BMP</p>
					</div>
				</label>
			</div>
			
			{file && (
				<div className="file-info">
					<p>Selected: {file.name}</p>
					<p>Size: {(file.size / 1024 / 1024).toFixed(2)} MB</p>
				</div>
			)}
			
			<Button 
				text="Detect Deepfake" 
				onClick={() => onUpload(file)} 
				disabled={!file}
			/>
		</div>
	);
};

export default UploadSection;
