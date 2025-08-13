import { useEffect, useState } from 'react'
import './App.css'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import MultipleQuries from './components/MultipleQuries'
import MutationQuery from './components/MutationQuery'

function App() {

  const [id, setId] = useState(1)

  const fetchData = async()=>{
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`)
    return await res.json()
  }

  const {data, isLoading, isError} = useQuery({queryKey:['abcd'], queryFn: fetchData, refetchInterval:5000})
  console.log(isLoading)
  console.log(data)
  useEffect(()=>{
    setInterval(()=>{
      setId(id+1)
    },5000)
  })
  return (
    <>
      {isLoading&&<>loading</>}
      {isError}
      {JSON.stringify(data)}
      <MultipleQuries/>
      <MutationQuery/>
    </>
  )
}

export default App
