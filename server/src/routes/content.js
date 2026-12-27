import express from 'express'
import { findQuizById, listQuizzes } from '../data/quizzes.js'
const router = express.Router()

const formatResponse = (searchedList) =>{
    return searchedList.map((list)=>({
        quizId:list.quizId,
        quizName:list.quizName,
        level:list.level
    }))
}   

const formatQuestions = //

router.get('/quizzes', async (req, res, next)=>{
    const rawSearch = req.query.search
    if (rawSearch !== undefined && typeof rawSearch !== 'string') {
        return res.status(400).json({error: 'Invalid input'})
    }
    const search = typeof rawSearch === 'string' ? rawSearch.trim() : ''
    const searchedList = await listQuizzes(search)
    const finalList = formatResponse(searchedList)
    return res.status(200).json(finalList)
})
router.get('/quizzes/:quizId', async (req, res)=>{
    const quizId = req.params.quizId
    const selectedQuiz = await findQuizById(quizId)
    if (!selectedQuiz) {
        return res.status(404).json({error: 'Quiz not found'})
    }
    return selectedQuiz
})

router.get('/reviews', (req, res)=>{

})
router.get('/reviews/:reviewId', (req, res)=>{
    
})

router.get('/vocabs', (req, res)=>{

})
router.get('/vocabs/:vocabId', (req, res)=>{
    
})

export default router