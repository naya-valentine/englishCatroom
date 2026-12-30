import { useState, useActionState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'

type FormState = {
    error: string | null
}
type QuizItem = {
    quizId: string,
    quizName: string,
    level: number
}



export function Quiz() {
    const [quizzes, setQuizzes] = useState<QuizItem[]>([])
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()
    const [state, formAction, isPending] = useActionState(
        async (_prev: FormState, formData: FormData): Promise<FormState> => {
            const search = String(formData.get('searchBar') ?? '')
            const res = await fetch(`/api/quizzes?search=${encodeURIComponent(search)}`)
            if (!res.ok) {
                return {error: 'Cannot load quizzes'}
            }
            const data = await res.json()
            setQuizzes(data)
            return {error: null}
        }, {error: null}
    )
    
    useEffect(()=>{
        let active = true
        async function loadQuizzes() {
            try {
                const res = await fetch('/api/quizzes?search=')
                if(!res.ok) {
                    setError('Cannot load quizzes')
                    return
                }
                const data = await res.json()
                if (active) setQuizzes(data)
            } catch (err) {
                setError('Cannot load quizzes')
                return
            }
            
        }
        loadQuizzes()
        return ()=> {
            active = false
        }
        
    }, [])

    function handleClick(quizId: string) {
        navigate(`/quizzes/${quizId}`)
    }
    
    return(
        <>
            <h1>Quiz</h1>
            <form action={formAction}>
                <label htmlFor='searchBar'>Find your quiz!</label>
                <input name='searchBar' id='searchBar' type='text' placeholder='Keyword'></input>
                <button disabled={isPending} type='submit'>Search</button>
            </form>
            <ul>
                {quizzes.map((q)=>(
                    <li key={q.quizId}>
                        <h2>{q.quizName}</h2>
                        <h3>Level: {q.level}</h3>
                        <button type='button' onClick={()=>handleClick(q.quizId)}>Start Quiz</button>
                    </li>
                ))}
            </ul>
            {state.error&&<p>{state.error}</p>}
            {error && <p>{error}</p>}
            {quizzes.length === 0 && <p>No quiz found</p>}
            
        </>
    )
}
type Questions = {
    question: string,
    answers: string[]
}
type QuizQuestions = {
    quizId: string, 
    quizName: string,
    level: number,
    questions: Questions[]
}
type IncorrectAnswers = {
    index: number,
    correctIndex: number, 
    reason: string[]
}
type QuizResult = {
    score: number, 
    total: number, 
    incorrectAnswers: IncorrectAnswers[]
}

export function QuizDetail() {
    const [quiz, setQuiz] = useState<QuizQuestions | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState<boolean>(true)
    const [curNum, setCurNum] = useState<number>(0)
    const [chosen, setChosen] = useState<number | null>(null)
    const [userAnswers, setUserAnswers] = useState<number[]>([])
    const [finish, setFinish] = useState<boolean>(false)
    const [result, setResult] = useState<QuizResult | null>(null)

    const { quizId } = useParams()

    useEffect(()=>{
        let active = true
        async function loadQuizDetail () {
            if (!quizId) return
            setError(null)
            try {
                const res = await fetch(`/api/quizzes/${encodeURIComponent(quizId)}`)
                if (!res.ok) {
                    return setError('Cannot load questions')
                }
                const data = await res.json()
                if (active) {
                    setQuiz(data)
                    setFinish(data.questions.length <= 1)
                }
            } catch (err) {
                return setError('Unable to fetch questions')
            } finally {
                setLoading(false)
            } 
        }
        loadQuizDetail()

        return ()=>{
            active = false
        }
    }, [quizId])

    if(loading || !quiz) return <p>Loading...</p>

    const questionList = quiz.questions

    
    function handleOption(i: number) {
        setChosen(i)
    }

    function handleNext() {
        if (chosen === null) return 
        if (curNum < questionList.length-1) {
            setCurNum((prev)=>prev+1)
            setUserAnswers((prev)=>[...prev, chosen])
            setChosen(null)
            console.log(userAnswers)
            if (curNum === questionList.length-2) {
                setFinish(true)
            }
        } 
    }

    async function handleFinish() {
        if (!quizId || chosen === null) return 
        const finalAnswers = [...userAnswers, chosen]
        console.log(finalAnswers)
        setUserAnswers(finalAnswers)
        setError(null)
        try {
            const res = await fetch(`/api/quizzes/${encodeURIComponent(quizId)}/check`, {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({answers: finalAnswers})
            })
            if (!res.ok) {
                const details = await res.text()
                return setError(`Unable to check results, status: ${res.status}, details: ${details}`)
            }
            const data = await res.json()
            setResult(data)
        } catch (err) {
            return setError('Unable to check results')
        }
    }
    if (result) {
        const score = result.score
        const total = result.total
        const incorrectAnswers = result.incorrectAnswers

        return(
            <>
                <h2>You have scored <strong>{score}/{total}</strong></h2>
                {score < total/2 ? <h3>Keep trying!</h3> : <h3>Amazing job!</h3>}
                <ul>
                    {incorrectAnswers.length > 0 && incorrectAnswers.map((i)=>(
                        <li key={i.index}>
                            <h3>Number {i.index + 1}</h3>
                            <h4>{questionList[i.index]?.question}</h4>
                            <h4>Your answer: {questionList[i.index]?.answers[userAnswers[i.index]]}</h4>
                            <h4>Correct answer: {questionList[i.index]?.answers[i.correctIndex]}</h4>
                            <h4>Reason: {i.reason}</h4>
                        </li>
                    ))}
                </ul>
                
            </>
        )
    }



    return (
        <>
            <h5>Question {curNum + 1}</h5>
            <h2>{quiz.quizName}</h2>
            <h3>{questionList[curNum].question}</h3>
            <ul>
                {questionList[curNum].answers.map((a, i)=>(
                    <li key={i}>
                        <button onClick={()=>handleOption(i)}>{a}</button>
                    </li>
                ))}
            </ul>
            {finish ? <button onClick={()=>handleFinish()} disabled={chosen === null}>Finish Quiz</button> : <button onClick={()=>handleNext()} disabled={chosen === null}>Next</button>}
            {error && <p>{error}</p>}
            
        </>
    )
}