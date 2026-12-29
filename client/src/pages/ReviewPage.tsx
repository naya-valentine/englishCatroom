import { useState, useActionState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'

type FormState = {
    error: string
}
type FormData = {

}
export function Review() {
    const [state, formAction, isPending] = useActionState(
        (_prev: FormState, formData: FormData)=>{

    }, {error: null})
    return(
        <>
            <h1>Review</h1>
            <form action={formAction}>
                <label htmlFor='searchBar'>Find your review!</label>
                <input id='searchBar' name='searchBar' type='text' placeholder='Keyword'></input>
                
            </form>
        </>
    )
}