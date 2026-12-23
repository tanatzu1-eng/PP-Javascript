export default function Ui({children}: {children: React.ReactNode;}) {
	return (
		<div className = "grid grid-cols-12">{children}</div>
	);
};
