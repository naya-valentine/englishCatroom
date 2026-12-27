import fs from 'fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const QUIZZES_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'storage', 'quizzes.json')

const readQuizzes = async () =>{
    try {
        const text = await fs.readFile(QUIZZES_FILE, 'utf8')
        const data = JSON.parse(text)
        return data
    } catch (err) {
        if (err.code === 'ENOENT') return []
        throw err
    }
}

export const findQuizById = async (quizId) => {
    const quizzes = await readQuizzes()
    const found = quizzes.find((q)=>q.quizId === quizId)
    return found
}

export const listQuizzes = async(search) => {
    const quizzes = await readQuizzes()
    const found = quizzes.filter((q)=>q.quizName.toLowerCase().includes(search.toLowerCase()))
    return found
}

