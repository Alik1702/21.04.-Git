import { buildConfig } from 'payload'
import { vercelPostgresAdapter } from '@payloadcms/db-vercel-postgres'
import { Users } from './backend/collections/Users/User'
export default buildConfig({




  collections: [Users],

  db: vercelPostgresAdapter(),


  secret: process.env.PAYLOAD_SECRET || '',
})