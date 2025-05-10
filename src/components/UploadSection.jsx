import { useState } from "react";
import Button from "./Button";

const UploadSection = ({ onUpload }) => {
	const [file, setFile] = useState(null);

	const handleFileChange = (event) => {
		setFile(event.target.files[0]);
	};

	return (
		<div>
			<input type="file" accept="image/*,video/*" onChange={handleFileChange} />
			{file && <p>{file.name}</p>}
			<Button text="Detect Deepfake" onClick={() => onUpload(file)} />
		</div>
	);
};

export default UploadSection;
