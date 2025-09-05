import type { ChangeEvent } from 'react';

export interface weatherProps {
	city?: string;
	country?: string;
	temp?: number;
	humidity?: number;
	wind_speed?: number;
	clouds?: string;
	description?: string;
	icon?: string;
	iconCode?: number;
}

export interface coordsProps {
	lat: number;
	lon: number;
}

export interface ListClimeProps {
	windSpeed?: number;
	humidity?: number;
	clouds?: string;
}

export interface SearchFormProps {
	onSubmit: (e: ChangeEvent<HTMLFormElement>) => void;
	onChangeInput: (e: ChangeEvent<HTMLInputElement>) => void;
	onClickButton: () => void;
	valueInput: string;
}

export interface useGetAxiosProps {
	url: string;
	params?: any;
}

export interface configApiParams {
	params: {
		appid: string;
		units: string;
		lang: string;
	};
}

export interface DataSectionProps {
	title: {
		text: string | number;
		prefix?: string;
		sufix?: string;
	};
	subtitle: string;
	description?: string;
}

export interface ImageContainerProps {
	iconType: string;
}

export interface logMessageProps {
	state: boolean;
	description?: string;
	statusCode?: string | number;
}

export interface EmptyStateProps extends logMessageProps {
	onAction?: () => void 
}

export interface ErrorMessageContentProps {
	tittle: string,
	errorDescription?: string,
	text: string,
	children?: React.ReactNode
}
