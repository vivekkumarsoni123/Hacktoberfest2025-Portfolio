import { useState } from 'react'
import axios from 'axios'

const Signup = () => {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [dob, setDob] = useState('')

  const handleSubmit = async (event) => {
    try {
        event.preventDefault();
        const data = {name, email, password, dob}
        const backendurl = 'http://localhost:8080/signup'
        const response = await axios.post(backendurl, data)
    
        if(response.status === 200 || response.status === 201) {
            console.log("Signup Successful")
            alert("Signup Successful")
        }
        else {
            console.log(response.data)
            alert(`Signup UnSuccessful: ${response.data.message}`)
        }
    } catch (error) {
        alert(`Signup UnSuccessful: ${response.data.message}`)
    } finally {
        alert("Method executed successfully")
    }

    setName('')
    setEmail('')
    setPassword('')
    setDob('')
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input type='text' placeholder='your name' value={name} onChange={(e)=> setName(e.target.value)}/> <br/> <br/>
        <label htmlFor="email">Email</label>
        <input type='email' placeholder='your email' value={email} onChange={(e)=> setEmail(e.target.value)}/><br/><br/>
        <label htmlFor="password">password</label>
        <input type='text' placeholder='your password' value={password} onChange={(e)=> setPassword(e.target.value)}/><br/><br/>
        <label htmlFor="dob">DOB</label>
        <input type='date' placeholder='your dob' value={dob} onChange={(e)=> setDob(e.target.value)}/><br/><br/>
        <button>Submit </button>
      </form>
    </div>
  )
}

export default Signup
