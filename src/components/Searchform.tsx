import type { SearchFormProps } from '../interfaces/base';
import { LocateFixed, Search } from 'lucide-react';

export const SearchForm = (props: SearchFormProps) => {
	const { onSubmit, onChangeInput, onClickButton, valueInput } = props;
	return (
		<div className="flex items-center gap-2">
			<form
				onSubmit={onSubmit}
				className="bg-[#262B3A] flex items-center gap-2 border border-[#3C445C] rounded p-2 focus-within:border-[#5DA8FF] transition-colors"
			>
				<input
					type="text"
					className="w-full bg-transparent outline-0 text-[#FFFFFF] placeholder-[#9BA1B5]"
					value={valueInput}
					onChange={onChangeInput}
					placeholder="Buscar ciudad..."
				/>
				<Search className="size-5 text-[#FFFFFF]" />
			</form>

			<button
				onClick={onClickButton}
				className="group flex items-center justify-center gap-2 border border-[#3C445C] bg-[#262B3A] hover:border-[#5DA8FF] focus:border-[#5DA8FF] rounded-md p-2.5 cursor-pointer transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#5DA8FF] focus:ring-offset-2 focus:ring-offset-[#11131C]"
			>
				<LocateFixed className="size-5 text-gray-400 group-hover:text-[#5DA8FF] transition-colors duration-300" />
				<span className="sr-only">Geolocalización</span>
			</button>
		</div>
	);
};
