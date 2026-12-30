import { useState, useActionState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'

type FormState = {
    error: string | null
}
type VocabItem = {
    vocabId: string,
    vocabName: string
}

export function Vocab() {
    const [vocabs, setVocabs] = useState<VocabItem[]>([])
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()
    const [state, formAction, isPending] = useActionState(
        async (_prev: FormState, formData: FormData):Promise<FormState>=>{ 
            const search = String(formData.get('searchBar') ?? '')
            const res = await fetch(`/api/vocabs?search=${encodeURIComponent(search)}`)
            if (!res.ok) {
                return {error: 'Cannot load vocabs'}
            }
            const data = await res.json()
            setVocabs(data)
            return {error: null}
    }, {error: null})
    
    useEffect(()=>{
        let active = true
        async function loadVocabs() {
            setError(null)
            try {
                const res = await fetch('/api/vocabs?search=')
                if (!res.ok) {
                    setError('Cannot load vocabs')
                    return
                }
                const data = await res.json()
                if (active) setVocabs(data)
            } catch (err) {
                setError('Cannot load vocabs')
                return
            }
        }
        loadVocabs()

        return () => {
            active = false
        }
    }, [])

    function handleClick(vocabId: string) {
        navigate(`/vocabs/${vocabId}`)
    }

    return(
        <>
            <h1>Vocab</h1>
            <form action={formAction}>
                <label htmlFor='searchBar'>Find your vocab!</label>
                <input id='searchBar' name='searchBar' type='text' placeholder='Keyword'></input>
                <button disabled={isPending} type='submit'>Search</button>
            </form>
            <ul>
                {vocabs && vocabs.map((v)=>(
                    <li key={v.vocabId}>
                        <h2>{v.vocabName}</h2>
                        <button type='button' onClick={()=>handleClick(v.vocabId)}>Start Vocab</button>
                    </li>
                ))}
            </ul>
            {state.error && <p>{state.error}</p>}
            {error && <p>{error}</p>}
            {vocabs.length === 0 && <p>No vocab found</p>}
            
        </>
    )
}
type List = {
    eng: string,
    ind: string
}
type VocabList = {
    vocabName: string,
    vocabId: string,
    list: List[]
}
export function VocabDetail() {
    const [vocab, setVocab] = useState<VocabList | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const { vocabId } = useParams()
    
    useEffect(()=>{
        let active = true
        async function loadVocabDetial() {
            if (!vocabId) return 
            setError(null)
            try {
                const res = await fetch(`/api/vocabs/${encodeURIComponent(vocabId)}`)
                if (!res.ok) {
                    setError('Cannot load list')
                }
                const data = await res.json()
                if(active) setVocab(data)
            } catch (err) {
                setError('Cannot load list')
            } finally {
                setLoading(false)
            }
        }
        loadVocabDetial()
        return ()=>{
            active = false
        }
    }, [vocabId])

    if (loading || !vocab) return <p>Loading...</p>

    return (
        <>
            <h2>{vocab.vocabName}</h2>
            <ul>
                {vocab.list.map((l)=>(
                    <li>
                        <p>English: {l.eng}</p>
                        <p>B.Indonesia: {l.ind}</p>
                    </li>
                ))}
            </ul>
            {error && <p>{error}</p>}
            
        </>
    )

}