import { useState, useEffect } from 'react'
import './index.css'

const KEY = 'eca225d39d7545128d4134448260505'

function App() {
	const [city, setCity] = useState('')
	const [weatherData, setWratherData] = useState(null)
	const [error, setError] = useState(null)
	const [loading, setLoading] = useState(null)
	const [coords, setCoords] = useState(null)
	function renderLoading() {
		return <p>Loading...</p>
	}
	function renderError() {
		return <p>{error}</p>
	}

	function renderWeather() {
		return (
			<div className='weather-card'>
				<h2>
					{`${weatherData?.location?.name}`},{' '}
					{`${weatherData?.location?.country}`}
				</h2>
				<img
					src={`https:${weatherData?.current?.condition?.icon}`}
					alt='icon'
					className='weather-icon'
				/>
				<p className='temperature'>
					{Math.round(weatherData?.current?.temp_c)}
				</p>
				<p className='condition'>{weatherData?.current?.condition?.text}</p>
				<div className='weather-details'>
					<p>Humidity: {weatherData?.current?.humidity}%</p>
					<p>Wind: {Math.round(weatherData?.current?.wind_kph)} km/h</p>
				</div>
			</div>
		)
	}

	useEffect(() => {
		if (!navigator.geolocation) {
			setError('Geolocation is not supported by your browser')
			return
		}
		navigator.geolocation.getCurrentPosition(
			position => {
				console.log(position)
				const { latitude, longitude } = position.coords
				setCoords({ latitude, longitude })
			},
			err => {
				;('geolocation error', err.message)
				setError('Failed to get your location')
			},
		)
	}, [])

	useEffect(() => {
		if (!city.trim() && !coords) {
			setWratherData(null)
			setError(null)
			return
		}

		async function getData() {
			setLoading(true)
			try {
				const query = city.trim()
					? city
					: `${coords.latitude},${coords.longitude}`

				const res = await fetch(
					`http://api.weatherapi.com/v1/current.json?key=${KEY}&q=${query}`,
				)
				const data = await res.json()
				if (data.error) {
					setError(data.error.message)
				}
				setWratherData(data)
			} catch (err) {
				console.log(err)
			} finally {
				setLoading(false)
			}
		}
		getData()
	}, [city, coords])

	return (
		<div className='app'>
			<div className='widget-container'>
				<div className='weather-card-container'>
					<h1 className='app-title'>Weather Widget </h1>
					<div className='search-container'>
						<input
							value={city}
							type='text'
							placeholder='Enter city name'
							className='search-input'
							onChange={e => setCity(e.target.value)}
						/>
					</div>
				</div>
				{loading && renderLoading()}
				{error && renderError()}
				{!loading && !error && weatherData && renderWeather()}
			</div>
		</div>
	)
}

export default App
