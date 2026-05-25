import { useState, useEffect } from 'react'
import './index.css'

const KEY = 'eca225d39d7545128d4134448260505'

function App() {
	const [city, setCity] = useState('Kholmsk')
	const [weatherData, setWratherData] = useState(null)
	const [error, setError] = useState(null)

	useEffect(() => {
		async function getData() {
			try {
				const res = await fetch(
					`http://api.weatherapi.com/v1/current.json?key=${KEY}&q=${city}`,
				)
				const data = await res.json()
				if (data.error) {
					setError(data.error.message)
				}
				setWratherData(data)
			} catch (err) {
				console.log(err)
			}
		}
		getData()
	}, [city])

	console.log(weatherData)
	// useEffect(() => {
	// 	async function getData() {
	// 		const res = await fetch(
	// 			`http://api.weatherapi.com/v1/current.json?key=${KEY}&q=${city}`,
	// 		)
	// 		const data = await res.json()
	// 		console.log(data)
	// 		setWratherData(data)
	// 	}
	// 	getData()
	// }, [])

	console.log(weatherData)
	// getData()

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
			</div>
		</div>
	)
}

export default App
