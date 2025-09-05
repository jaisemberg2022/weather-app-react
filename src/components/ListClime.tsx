import { DynamicIcon } from 'lucide-react/dynamic';
import type { ListClimeProps } from '../interfaces/base';

export const ListClime = ({ clouds, humidity, windSpeed }: ListClimeProps) => {
	return (
		<ul className="flex flex-col divide-y divide-[#3C445C]">
			<li className="flex justify-between items-center px-4 py-2">
				<div className="flex items-center gap-2">
					<DynamicIcon className="size-5 text-[#5DA8FF]" name="wind" />
					<span className="text-xs text-[#9BA1B5]">Viento</span>
				</div>

				<div className="text-xs text-white">
					{windSpeed} <span>km/h</span>
				</div>
			</li>

			<li className="flex justify-between items-center px-4 py-2">
				<div className="flex items-center gap-2">
					<DynamicIcon name="droplets" className="size-5 text-[#5DA8FF]" />
					<span className="text-xs text-[#9BA1B5]">Humedad</span>
				</div>

				<div className="text-xs text-white">
					{humidity} <span>%</span>
				</div>
			</li>

			<li className="flex justify-between items-center px-4 py-2">
				<div className="flex items-center gap-2">
					<DynamicIcon name="cloud" className="size-5 text-[#5DA8FF]" />
					<span className="text-xs text-[#9BA1B5]">Nubes</span>
				</div>

				<div className="text-xs text-white">
					{clouds} <span>%</span>
				</div>
			</li>
		</ul>
	);
};
