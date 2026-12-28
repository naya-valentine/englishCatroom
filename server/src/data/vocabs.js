import fs from 'fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const VOCABS_FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'storage', 'vocabs.json')

const readVocabs = async () => {
    try {
        const text = await fs.readFile(VOCABS_FILE, 'utf8')
        const data = JSON.parse(text)
        return data
    } catch(err) {
        if (err.code === 'ENOENT') return []
        throw err
    }
}

export const findVocabById = async (vocabId) =>{
    const vocabs = await readVocabs()
    const found = vocabs.find((v)=>v.vocabId === vocabId)
    return found
}

export const listVocabs = async (search) =>{
    const vocabs = await readVocabs()
    const found = vocabs.filter((v)=>v.vocabName.toLowerCase().includes(search.toLowerCase()))
    return found
}