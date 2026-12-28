import { useState, useActionState } from 'react'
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
    const navigate = useNavigate()
    const [state, formAction, isPending] = useActionState(
        async (_prev: FormState, formData: FormData): Promise<FormState> => {
            const search = String(formData.get('inputBar')) ?? ''
            const res = await fetch(`/api/quizzes?search=${encodeURIComponent(search)}`)
            if (!res.ok) {
                return {error: 'Cannot load quizzes'}
            }
            const data = await res.json()
            setQuizzes(data)
            return {error: null}
        }, {error: null}
    )
    function handleClick(quizId: string) {
        navigate(`/quizzes/${quizId}`)
    }
    return(
        <>
            <form action={formAction}>
                <label htmlFor='searchBar'>
                    <input id='searchBar' type='text'></input>
                </label>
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

export function QuizDetail() {
    const [quiz, setQuiz] = useState<QuizQuestions | null>(null)
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()

    const { quizId } = useParams()
    const res = await fetch(`/api/quizzes/:${quizId}`)
    if (!res.ok) {
        setError('Cannot load questions')
    }
    const data = await res.json()
    setQuiz(data)
    const questionList = data.questions


    const [curNum, setCurNum] = useState<number>(0)
    const [chosen, setChosen] = useState<number | null>(null)

    function handleOption(i) {
        setChosen(i)
    }

    let userAnswers = []
    function handleNext() {
        if (curNum < questionList.length) {
            setCurNum((prev)=>prev+1)
            userAnswers.push(chosen)
        } else {
            finished = true
        }
    }

    
    let finished = false
    function handleFinish() {
        navigate(`/quizzes/${quizId}/check`)
    }



    return (
        <>
            <h5>Question {curNum + 1}</h5>
            <h2>{quiz.quizName}</h2>
            <h3>{questionList[curNum].question}</h3>
            <ul>
                {questionList[curNum].answers.map((a, i)=>(
                    <li>
                        <button onClick={()=>handleOption(i)}>{a}</button>
                    </li>
                ))}
            </ul>
            {finished ? <button onClick={()=>handleFinish()}>Finish Quiz</button> : <button onClick={()=>handleNext()}>Next</button>}
            {error && <p>{error}</p>}
            
        </>
    )

}