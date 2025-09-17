/*  */
import { countries } from "../../data/countries"
import styles from "./Form.module.css"
import type { SearchType } from "../../types"
import { useState, type ChangeEvent, type FormEvent } from "react"
import Alert from "../Alert/Alert"

type FormProps = {
    fetchWeather: (search: SearchType) => Promise<void>
}

export default function Form({fetchWeather} : FormProps) {



    const [search, setSearch] = useState<SearchType>({
        city: '',
        country: ''
    })

    const [alert, setAlert] = useState('')

    const handleChangue = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>) => {
        setSearch({
            ...search,
            [e.target.name] : e.target.value
        })
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if(Object.values(search).includes('')){
            setAlert('Todos los campos son obligatorios')
            return
        }

        fetchWeather(search)
    }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>

        {alert && <Alert>{alert}</Alert>}
        <div className={styles.field}>
            <label htmlFor="city">Ciudad:</label>
            <input
                id="city"
                type="text"
                name="city"
                placeholder='ciudad'
                value={search.city}
                onChange={handleChangue}
            />

        </div>
        
        <div className={styles.field}>
            <label htmlFor="country">Pais:</label>
            <select
                id="country"
                value={search.country}
                name="country"
                onChange={handleChangue}
            >
                <option value="">-- Señeccione un Pais --</option>
                {countries.map((country) => (
                    <option 
                        value={country.code} 
                        key={country.code}
                    >{country.name}</option>
                ))}
            </select>
        </div>

        <input className={styles.submit} type="submit" value='Consultar Clima'></input>
    </form>
  )
}
