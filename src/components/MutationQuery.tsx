import { useMutation, useQueryClient } from "@tanstack/react-query"
import React, { useState } from "react";

interface Todo{
    id?: number;
    title:string;
    completed: boolean
}

function MutationQuery() {


    const postTodo = async(newTodo: Todo)=>{
        const response = await fetch('https://jsonplaceholder.typicode.com/todos',{
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newTodo)
        });

        return response.json();
    }

    const handleForm = (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        mutate({title, completed: false})
        setTitle("")

    }

    const queryClient= useQueryClient();

    const {mutate, error, status} = useMutation<Todo, Error, Todo>({
        mutationFn: postTodo,
        onSuccess: ()=>{
            queryClient.invalidateQueries(['abcd'])
        }
    })

    const [title, setTitle] = useState("")
    return (
    <>
        <form onSubmit={handleForm}>
            <input type="text" onChange={(e)=>setTitle(e.target.value)} />
            <button type="submit">{status=== 'pending'? "Adding": "Add Todo"}</button>
        </form>

        {error&& <h1>There is an error</h1>}
        {status==='success' && <h1>Success</h1>}
        
    </>
  )
}

export default MutationQuery