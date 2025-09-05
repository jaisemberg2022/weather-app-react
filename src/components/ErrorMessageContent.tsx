import type { ErrorMessageContentProps } from "../interfaces/base";

export const ErrorMessageContent = (props: ErrorMessageContentProps) => {
    const {tittle, errorDescription, text, children} = props;
	return (
		<>
			<h3 className="text-3xl font-bold text-white">{tittle}</h3>
			<pre className="bg-[#2C344B] text-[#FF6B6B] rounded-md p-4 font-mono text-sm">
				<code>{errorDescription}</code>
			</pre>
			<span className="text-[#D1D5DB] text-base font-normal opacity-90">{text}</span>
            {children}
		</>
	);
};
