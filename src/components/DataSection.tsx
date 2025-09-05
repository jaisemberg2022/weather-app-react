import type { DataSectionProps } from '../interfaces/base';

export const DataSection = (props: DataSectionProps) => {
	const { description, subtitle, title: tittle } = props;
	const { text, prefix: preffix, sufix: suffix } = tittle;
	return (
		<>
			<h2 className="text-5xl font-bold flex items-start justify-center text-white">
				{preffix && preffix.length > 0 && (
					<span className="text-xl text-[#9BA1B5] mr-2">{preffix}</span>
				)}

				{text}

				{suffix && suffix.length > 0 && (
					<span className="text-xl text-[#9BA1B5] ml-2">{suffix}</span>
				)}
			</h2>
			<h3 className="text-2xl font-semibold text-center text-white">
				{subtitle}
			</h3>
			<h5 className="text-[#9BA1B5] text-center">{description}</h5>
		</>
	);
};
