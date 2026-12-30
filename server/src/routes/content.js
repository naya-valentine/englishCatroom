import express from 'express'
import { findQuizById, listQuizzes } from '../data/quizzes.js'
import { findReviewById, listReviews } from '../data/reviews.js'
import { findVocabById, listVocabs } from '../data/vocabs.js'
const router = express.Router()

const formatQuizzes = (searchedList) =>{
    return searchedList.map((list)=>({
        quizId:list.quizId,
        quizName:list.quizName,
        level:list.level
    }))
}

const formatReviews = (searchedList) => {
    return searchedList.map((r)=>({
        reviewId: r.reviewId, 
        reviewName: r.reviewName
    }))
}

const formatVocabs = (searchedList) => {
    return searchedList.map((v)=>({
        vocabId: v.vocabId, 
        vocabName: v.vocabName
    }))
}

const formatQuestions = (selected, questions) => {
    return {
        quizId: selected.quizId,
        quizName: selected.quizName,
        level: selected.level,
        questions: questions.map((q)=>({question: q.question, answers: q.answers}))
    }
}
const checkQuiz = (answers, correctAnswers, reasons) => {
    let incorrectAnswers = []
    for (let i = 0; i < correctAnswers.length; i++) {
        if (answers[i] !== correctAnswers[i]) {
            incorrectAnswers.push({
                index: i, 
                correctIndex: correctAnswers[i],
                reason: reasons [i]
            })
        }
    }
    const score = correctAnswers.length - incorrectAnswers.length
    
    return {score, total: correctAnswers.length,incorrectAnswers}
    
}

router.get('/quizzes', async (req, res)=>{
    const rawSearch = req.query.search
    if (rawSearch !== undefined && typeof rawSearch !== 'string') {
        return res.status(400).json({error: 'Invalid input'})
    }
    const search = typeof rawSearch === 'string' ? rawSearch.trim() : ''
    const searchedList = await listQuizzes(search)
    const finalList = formatQuizzes(searchedList)
    return res.status(200).json(finalList)
})
router.get('/quizzes/:quizId', async (req, res)=>{
    const quizId = req.params.quizId
    const selected = await findQuizById(quizId)
    if (!selected) {
        return res.status(404).json({error: 'Quiz not found'})
    }
    const questions = selected.questions
    if (!Array.isArray(questions)) {
        return res.status(500).json({error: 'Questions unavailable'})
    }
    const finalQuiz = formatQuestions(selected, questions)
    return res.status(200).json(finalQuiz)
})

router.post('/quizzes/:quizId/check', async(req, res)=>{
    const { answers } = req.body ?? {}
    if ( !Array.isArray(answers)) {
        return res.status(400).json({error: 'Invalid answers'})
    }
    const quizId = req.params.quizId
    const selected = await findQuizById(quizId)
    if (!selected) {
        return res.status(404).json({error: 'Quiz not found'})
    }
    
    const questions = selected.questions
    if (!Array.isArray(questions)) {
        return res.status(404).json({error: 'Questions unavailable'})
    }
    let correctAnswers = []
    questions.forEach((q)=>(correctAnswers.push(q.correctIndex)))
    if (answers.length !== correctAnswers.length || !answers.every((a, i)=>Number.isInteger(a) && a>=0 && a<questions[i].answers.length)) {
        return res.status(400).json({error: 'Invalid answers'})
    }

    let reasons = []
    questions.forEach((q)=>(reasons.push(q.reason)))

    const result = checkQuiz(answers, correctAnswers, reasons)
    return res.status(200).json(result)
})

router.get('/reviews', async (req, res)=>{
    const rawSearch = req.query.search
    if (rawSearch !== undefined && typeof rawSearch !== 'string') {
        return res.status(400).json({error: 'Invalid input'})
    }
    const search = typeof rawSearch === 'string' ? rawSearch.trim() : ''
    const searchedList = await listReviews(search)
    const finalList = formatReviews(searchedList)
    return res.status(200).json(finalList)
})
router.get('/reviews/:reviewId', async (req, res)=>{
    const reviewId = req.params.reviewId
    const selected = await findReviewById(reviewId)
    if (!selected) {
        return res.status(404).json({error: 'Review not found'})
    }
    console.log('server ok')
    return res.status(200).json(selected)
    
})

router.get('/vocabs', async (req, res)=>{
    const rawSearch = req.query.search
    if (rawSearch !== undefined && typeof rawSearch !== 'string') {
        return res.status(400).json({error: 'Invalid input'})
    }
    const search = typeof rawSearch === 'string' ? rawSearch.trim() : ''
    const searchedList = await listVocabs(search)
    const finalList = formatVocabs(searchedList)
    return res.status(200).json(finalList)
})
router.get('/vocabs/:vocabId', async (req, res)=>{
    const vocabId = req.params.vocabId
    const selected = await findVocabById(vocabId)
    if (!selected) {
        return res.status(404).json({error: 'Vocab not found'})
    }
    return res.status(200).json(selected)
})

export default router