export const Loader = () => {
	return (
		<div className="bg-[#11131C] min-h-dvh grid place-content-center">
			<div className="flex flex-col items-center gap-4">
				<div className="size-12 border-4 border-white border-t-[#5DA8FF] rounded-full animate-spin"></div>
				<span className="text-[#9BA1B5] font-semibold text-2xl">
					Cargando...
				</span>
			</div>
		</div>
	);
};

