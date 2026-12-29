import HomePage from './pages/HomePage'
import {Quiz, QuizDetail} from './pages/QuizPage'
import {Routes, Route} from 'react-router-dom'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<HomePage />}/>
      <Route path='quizzes' element={<Quiz />}/>
      <Route path='quizzes/:quizId' element={<QuizDetail />}/>
    </Routes>
  )
}