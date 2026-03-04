import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key'
const TOKEN_EXPIRY = process.env.TOKEN_EXPIRY || '86400' // 24 hours

export interface JWTPayload {
  id: number
  email: string
  is_admin: boolean
}

export const hashPassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, 12)
}

export const verifyPassword = async (password: string, hashedPassword: string): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword)
}

export const generateJWT = (payload: JWTPayload): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: parseInt(TOKEN_EXPIRY) })
}

export const verifyJWT = (token: string): JWTPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload
  } catch (error) {
    return null
  }
}

export const generateMembershipNumber = async (year: string): Promise<string> => {
  const currentYear = year.slice(-2) // Get last 2 digits
  const prefix = `TLA${currentYear}`
  
  // This would typically be a database operation to get the next sequence number
  // For now, we'll use a simple approach
  const sequenceNumber = Math.floor(Math.random() * 9000) + 1000
  
  return `${prefix}${sequenceNumber}`
}
