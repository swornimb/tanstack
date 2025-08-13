import { useQueries } from '@tanstack/react-query'

const fetchOne = async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    return res.json()
}

const fetchTwo = async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/2')
    return res.json()
}

const fetchThree = async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/3')
    return res.json()
}
function MultipleQuries() {
    const data = useQueries({queries:[
        {
            queryKey:[1],
            queryFn: fetchOne
        },
        {
            queryKey:[2],
            queryFn: fetchTwo
        },
        {
            queryKey:[3],
            queryFn: fetchThree
        }
    ]})

    
  return (
    <div>
        {data.map(oneData=>(
            <div>{oneData.data?.title}</div>
        ))}    
    </div>
  )
}

export default MultipleQuries