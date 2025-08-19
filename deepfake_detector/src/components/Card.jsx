const Card = ({ children }) => {
	return (
		<div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg">
			{children}
		</div>
	);
};

export default Card;
