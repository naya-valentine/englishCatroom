import HomePage from './pages/HomePage'
import {Quiz, QuizDetail} from './pages/QuizPage'
import {Routes, Route} from 'react-router-dom'
import {Review, ReviewDetail} from './pages/ReviewPage'
import {Vocab, VocabDetail} from './pages/VocabPage'
export default function App() {
  return (
    <Routes>
      <Route path='/' element={<HomePage />}/>
      <Route path='quizzes' element={<Quiz />}/>
      <Route path='quizzes/:quizId' element={<QuizDetail />}/>
      <Route path='reviews' element={<Review />}/>
      <Route path='reviews/:reviewId' element={<ReviewDetail />}/>
      <Route path='vocabs' element={<Vocab />}/>
      <Route path='vocabs/:vocabId' element={<VocabDetail />}/>
    </Routes>
  )
}