import { useState, useActionState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'

type FormState = {
    error: string | null
}
type ReviewItem = {
    reviewId: string,
    reviewName: string
}

export function Review() {
    const [reviews, setReviews] = useState<ReviewItem[]>([])
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()
    const [state, formAction, isPending] = useActionState(
        async (_prev: FormState, formData: FormData):Promise<FormState>=>{ 
            const search = String(formData.get('searchBar') ?? '')
            const res = await fetch(`/api/reviews?search=${encodeURIComponent(search)}`)
            if (!res.ok) {
                return {error: 'Cannot load reviews'}
            }
            const data = await res.json()
            setReviews(data)
            return {error: null}
    }, {error: null})
    
    useEffect(()=>{
        let active = true
        async function loadReviews() {
            setError(null)
            try {
                const res = await fetch('/api/reviews?search=')
                if (!res.ok) {
                    setError('Cannot load reviews')
                    return
                }
                const data = await res.json()
                if (active) setReviews(data)
            } catch (err) {
                setError('Cannot load reviews')
                return
            }
        }
        loadReviews()

        return () => {
            active = false
        }
    }, [])

    function handleClick(reviewId: string) {
        navigate(`/reviews/${reviewId}`)
    }

    return(
        <>
            <h1>Review</h1>
            <form action={formAction}>
                <label htmlFor='searchBar'>Find your review!</label>
                <input id='searchBar' name='searchBar' type='text' placeholder='Keyword'></input>
                <button disabled={isPending} type='submit'>Search</button>
            </form>
            <ul>
                {reviews && reviews.map((r)=>(
                    <li key={r.reviewId}>
                        <h2>{r.reviewName}</h2>
                        <button type='button' onClick={()=>handleClick(r.reviewId)}>Start Review</button>
                    </li>
                ))}
            </ul>
            {state.error && <p>{state.error}</p>}
            {error && <p>{error}</p>}
            {reviews.length === 0 && <p>No review found</p>}
            
        </>
    )
}
type Material = {
    header: string,
    bodyEng: string,
    bodyInd: string
}
type ReviewMaterials = {
    reviewName: string,
    reviewId: string,
    material: Material[]
}
export function ReviewDetail() {
    const [review, setReview] = useState<ReviewMaterials | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const { reviewId } = useParams()
    
    useEffect(()=>{
        let active = true
        async function loadReviewDetial() {
            if (!reviewId) return 
            setError(null)
            try {
                const res = await fetch(`/api/reviews/${encodeURIComponent(reviewId)}`)
                if (!res.ok) {
                    setError('Cannot load material')
                }
                const data = await res.json()
                if(active) setReview(data)
            } catch (err) {
                setError('Cannot load material')
            } finally {
                setLoading(false)
            }
        }
        loadReviewDetial()
        return ()=>{
            active = false
        }
    }, [reviewId])

    if (loading || !review) return <p>Loading...</p>

    return (
        <>
            <h2>{review.reviewName}</h2>
            <div>
                {review.material.map((m)=>(
                    <div>
                        <h3>{m.header}</h3>
                        <p>{m.bodyEng}</p>
                        <p>{m.bodyEng}</p>
                    </div>
                ))}
            </div>
            {error && <p>{error}</p>}
            
        </>
    )

}