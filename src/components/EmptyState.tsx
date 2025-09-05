import type { JSX } from 'react';
import type { EmptyStateProps } from '../interfaces/base';
import { ErrorMessageContent } from './ErrorMessageContent';

export const EmptyState = (props: EmptyStateProps) => {
	const { description, statusCode, onAction } = props;
	let content: JSX.Element;

	switch (statusCode) {
		case 404:
			content = (
				<ErrorMessageContent
					tittle="Elemento no encontrado"
					errorDescription={description}
					text="No existen registros alineados con tu búsqueda. Inténtalo de nuevo."
				>
					<div>
						<button
							onClick={onAction}
							className="bg-[#1D2233] text-[#6B7185] font-semibold py-2 px-6 rounded-md border border-[#6B7185] hover:bg-[#E04848] hover:border-[#E04848] hover:text-white transition-colors duration-200 cursor-pointer"
						>
							Volver
						</button>
					</div>
				</ErrorMessageContent>
			);
			break;

		case 1:
			content = (
				<ErrorMessageContent
					tittle="Sin acceso a ubicación"
					errorDescription={description}
					text="Sigue los siguientes pasos para configurar correctamente el navegador:"
				>
					<div className="max-h-96 overflow-y-auto px-2 custom-scrollbar">
						<ol className="text-[#E0E6F2] opacity-90 text-base list-decimal list-inside space-y-4 text-justify">
							<li>
								En la parte superior izquierda de la barra de búsqueda del
								navegador, accede al botón con el icono de alerta.
								<img
									src="/images/paso1.jpg"
									alt="paso-1"
									className="w-full object-contain mt-2"
								/>
							</li>
							<li>
								Al oprimirlo, aparecerá un modal con la opción "Ubicación" y un
								interruptor desactivado. Deberás activarlo.
								<img
									src="/images/paso2.png"
									alt="paso-2"
									className="w-full object-contain mt-2"
								/>
							</li>
							<li>
								Recarga la página para actualizar la configuración del
								navegador.
								<img
									src="/images/paso3.png"
									alt="paso-3"
									className="w-full object-contain mt-2"
								/>
							</li>
						</ol>
					</div>
				</ErrorMessageContent>
			);
			break;

		default:
			content = (
				<span>
					{description}, {statusCode}
				</span>
			);
	}

	return (
		<div className="bg-[#1D2233] p-5 rounded-2xl shadow-md text-center">
			<div className="flex flex-col gap-4 rounded-lg max-w-md">{content}</div>
		</div>
	);
};
