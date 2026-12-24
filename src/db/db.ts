import 'dotenv/config'
import { Pool } from 'pg'

const isProd = process.env.NODE_ENV === 'production'
const connectionString = isProd
  ? process.env.DATABASE_PROD_URL
  : process.env.DATABASE_DEV_URL

if (!connectionString) {
  throw new Error(`Missing ${isProd ? 'DATABASE_PROD_URL' : 'DATABASE_DEV_URL'}`)
}

export const db = new Pool({ connectionString })