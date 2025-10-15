import React, {useState} from 'react'
import { useDispatch } from 'react-redux'
import { registerAuth } from './store/slices/Thunk'
import { Login } from "./Login";     

export const Registro = () => {

  const dispatch = useDispatch()

  const [ formState, setFormState ] = useState({
    email: "jlopez0313@hotmail.com",
    password: "123456"
  })

  const onInputChange = ( evt) => {
    const { name, value } = evt.target;
    setFormState({
      ...formState,
      [name]: value
    })
  }

  const onSubmit = (event ) => {
    event.preventDefault()
    console.log(formState)
    dispatch( registerAuth( formState.email, formState.password ) )
  }

  return (
    <>
      <h1>Registro</h1>
      <hr />
      <form onSubmit={(event) => onSubmit(event)}>
        <input name ='email' type='email' onChange={( event ) => onInputChange(event) } value={formState.email} />
        <input name ='password' type='password' onChange={( event ) => onInputChange(event) } value={formState.password} />
        <button type="submit"> Registro </button>
      </form>
      <Login />
    </>
  )
}