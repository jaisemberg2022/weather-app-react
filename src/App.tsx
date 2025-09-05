import { useEffect, useState, type ChangeEvent } from 'react';
import type {coordsProps,logMessageProps,weatherProps} from './interfaces/base';
import { Loader, ListClime, SearchForm, ImageContainer, EmptyState, DataSection } from './components';
import { BASE_URL, conditionsCodes, config, icons } from './utils/conts';
import { useGetAxios } from './hooks/useGetAxios';
import axios from 'axios';

function App() {
	const [cityName, setCityName] = useState<string>('');
	const [coords, setCoords] = useState<coordsProps | null>(null);
	const [weather, setWeather] = useState<weatherProps | null>(null);
	const [searchValue, setSearchValue] = useState<string>('');
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<logMessageProps>({ state: false });

	const conditionKeys = Object.keys(
		conditionsCodes,
	) as (keyof typeof conditionsCodes)[];
	const iconsIndex: string | undefined = conditionKeys.find((k) =>
		conditionsCodes[k].includes(weather?.iconCode!),
	);

	const handleSubmit = (e: ChangeEvent<HTMLFormElement>): void => {
		e.preventDefault();
		if (searchValue.trim() === '') return;
		setCityName(searchValue);
		setSearchValue('');
	};
	const getCoords = (): void => {
		if (!navigator.geolocation) {
			alert('Geolocalización no es soportada por tu navegador');
			return;
		}

		const success = (position: GeolocationPosition): void => {
			const { latitude, longitude } = position.coords;
			setCoords({
				lat: latitude,
				lon: longitude,
			});
		};

		const error = (err: GeolocationPositionError): void => {
			alert('No se pudo obtener tu ubicación');
			setError({
				state: true,
				description: err.message,
				statusCode: err.code,
			});
		};

		navigator.geolocation.getCurrentPosition(success, error);
	};

	const getIcon = (key: string | undefined): string => {
		if (key && icons.hasOwnProperty(key)) {
			return icons[key as keyof typeof icons];
		}
		return '❓';
	};

	useEffect(() => {
		const getCityName = async () => {
			const response = await useGetAxios({ url: 'https://ipinfo.io/json' });
			setCityName(response.data.city);
		};
		getCityName();
	}, []);

	useEffect(() => {
		const getDataWeatherByCity = async () => {
			if (!cityName) return;
			setLoading(true);
			try {
				const response = await useGetAxios({
					url: `${BASE_URL}`,
					params: {
						...config.params,
						q: cityName,
					},
				});
				setWeather({
					city: response.data.name,
					country: response.data.sys.country,
					temp: response.data.main.temp,
					humidity: response.data.main.humidity,
					wind_speed: response.data.wind.speed,
					clouds: response.data.clouds.all,
					description: response.data.weather[0].description,
					icon: response.data.weather[0].icon,
					iconCode: response.data.weather[0].id,
				});
			} catch (error: unknown) {
				axios.isAxiosError(error) &&
					setError({
						state: true,
						description: error.message,
						statusCode: error.status,
					});
			} finally {
				setLoading(false);
			}
		};
		getDataWeatherByCity();
	}, [cityName]);

	useEffect(() => {
		const getCoords = async () => {
			if (!coords?.lat || !coords?.lon) return;
			setLoading(true);
			try {
				const response = await useGetAxios({
					url: BASE_URL,
					params: {
						lat: coords.lat,
						lon: coords.lon,
						...config.params,
					},
				});

				setWeather({
					city: response.data.name,
					country: response.data.sys.country,
					temp: response.data.main.temp,
					humidity: response.data.main.humidity,
					wind_speed: response.data.wind.speed,
					clouds: response.data.clouds.all,
					description: response.data.weather[0].description,
					icon: response.data.weather[0].icon,
					iconCode: response.data.weather[0].id,
				});
			} catch (error) {
				axios.isAxiosError(error) &&
					setError({
						state: true,
						description: error.message,
						statusCode: error.status,
					});
			} finally {
				setLoading(false);
			}
		};
		getCoords();
	}, [coords]);

	useEffect(() => {}, [error]);

	if (loading) return <Loader />;
	else
		return (
			<div className="bg-[#11131C] min-h-dvh grid place-content-center">
				{!error.state ? 
					<div className="bg-[#1D2233] p-5 rounded-2xl shadow-md">
						<SearchForm
							onSubmit={handleSubmit}
							valueInput={searchValue}
							onChangeInput={(e) => setSearchValue(e.target.value)}
							onClickButton={getCoords}
						/>

						<div className="mt-4 space-y-4">
							<ImageContainer iconType={getIcon(iconsIndex)} />
							<DataSection
								title={{
									text: weather && weather.temp ? weather?.temp.toFixed(0) : '',
									sufix: '°C',
								}}
								subtitle={`${weather?.city}, ${weather?.country}`}
								description={weather?.description}
							/>
							<ListClime
								clouds={weather?.clouds}
								humidity={weather?.humidity}
								windSpeed={weather?.wind_speed}
							/>
						</div>
					</div>
				 : 
					<EmptyState {...error} onAction={() => {
						setError({state: false})
					}}/>
				}
			</div>
		);
}
	
export default App;
