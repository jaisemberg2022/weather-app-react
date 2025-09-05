import type { ImageContainerProps } from "../interfaces/base";

export const ImageContainer = (props: ImageContainerProps) => {
	return (
		<div className="size-28 bg-[#5DA8FF] rounded mx-auto flex items-center justify-center">
			<span role="img" className="text-7xl">
				{props.iconType}
			</span>
		</div>
	);
};
