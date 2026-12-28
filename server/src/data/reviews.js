import fs from 'fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const REVIEWS_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'storage', 'reviews.json')

const readReviews = async () => {
    try {
        const text = await fs.readFile(REVIEWS_FILE, 'utf8')
        const data = JSON.parse(text)
        return data
    } catch(err) {
        if (err.code === 'ENOENT') return []
        throw err
    }
}

export const findReviewById = async (reviewId) =>{
    const reviews = await readReviews()
    const found = reviews.find((r)=>r.reviewId === reviewId)
    return found
}

export const listReviews = async (search) =>{
    const reviews = await readReviews()
    const found = reviews.filter((r)=>r.reviewName.toLowerCase().includes(search.toLowerCase()))
    return found
}