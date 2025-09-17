import axios from 'axios'
// import {object, string ,number, type InferOutput, parse} from 'valibot'
// import { Weather, type SearchType } from '../types'
import {type SearchType } from '../types'
import { z} from 'zod'
import { useMemo, useState } from 'react'

// unknown no se conoce el tipo de datos se puede recibir en una api

//este forma de type no es mantenible pero garantiza que la respuesta que es desconocida, cumpla con todas las comprobaciones 
// function isWeatherResponse(weather : unknown) : weather is Weather {
//     return (
//         Boolean(weather) &&
//         typeof weather === 'object' &&
//         typeof(weather as Weather).name === 'string' &&
//         typeof (weather as Weather).main.temp === 'number' &&
//         typeof (weather as Weather).main.temp_max === 'number' &&
//         typeof (weather as Weather).main.temp_min === 'number' 
//     )
// }

//zod
const Weather = z.object({
    name: z.string(),
    main: z.object({
        temp: z.number(),
        temp_max: z.number(),
        temp_min: z.number()
    })
})
 
type Weather = z.infer<typeof Weather>

// valibot
// const WeatherSchema = object({
//     name: string(),
//     main: object({
//         temp: number(),
//         temp_max: number(),
//         temp_min: number()
//     })
// })

// type Weather = InferOutput<typeof WeatherSchema>


const initialState = {
    name: '',
    main: {
        temp: 0,
        temp_max: 0,
        temp_min: 0
    }
}

export default function useWeather() {


    const [weather, setWeather] = useState<Weather>(initialState)

    const [loading, setLoading] = useState(false)
    const [notFound, setNotFound] = useState(false)

    //async para bloquear el codigo hasta tener respuesta
    const fetchWeather = async(search: SearchType) =>{
        setLoading(true)
        setWeather(initialState)
        //se deben ocultar las api key en .env.local
        // const appId = '96af1e951d6a39e2b5dafa4d251c0c2e' 
        const appId = import.meta.env.VITE_API_KEY
        try {
            const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${search.city},${search.country}&appid=${appId}`
            const {data} = await axios(geoUrl)


            //comprobar si existe

            if(!data[0]){
                setNotFound(true)
                return
            }
             setNotFound(true)
            
            const lat = data[0].lat
            const lon = data[0].lon

            const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=kelvin&lang=es&appid=${appId}`
              //ZOD
            const {data: weatherResult} = await axios(weatherUrl)
            //verifica si el resultado de la api coincide con la estructura en zod
            const result = Weather.safeParse(weatherResult)

            if(result.success){
                setWeather(result.data)
                
            }else{
                console.log('Respuesta mal formada: la estructura de zod no coincide con la de la api')
            }


            //1- una forma de type pero ejecuta el codigo sin comprobacion llama al index.ts de types const {data: weatherResult} = await axios<Weather>(weatherUrl)

            //2- type ward      
            // const {data: weatherResult} = await axios(weatherUrl)
            // const result = isWeatherResponse(weatherResult)
            // if(result) {
            //    console.log(weatherResult.main)
            // }else{
            //     console.log('Respuesta mal formada')
            // }

            //3- valibot
            // const{data: weatherResult} = await axios(weatherUrl)
            //comprobar el json que se obtiene
            // const result = parse(WeatherSchema, weatherResult)
            // console.log(result)

        }catch(error) {
            console.log(error)
            console.log("error: no existe resultado")
            
        }finally {
            setLoading(false)
        }
    }

    const hasWeatherData = useMemo(() => weather.name , [weather] )


    return {
        weather,
        loading,
        notFound,
        fetchWeather,
        hasWeatherData
    }
}