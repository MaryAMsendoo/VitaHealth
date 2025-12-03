// context/UserContext.tsx - UPDATED
'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface User {
    id: string
    name: string
    email: string
    role: 'patient' | 'doctor'
    createdAt: string
    avatar?: string
    phone?: string
    dateOfBirth?: string
    specialization?: string
    licenseNumber?: string
}

export interface AuthContextType {
    user: User | null
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
    register: (userData: Omit<User, 'id' | 'createdAt'> & { password: string }) => Promise<{ success: boolean; error?: string }>
    logout: () => void
    isLoading: boolean
    testAccounts: { email: string; password: string; role: 'patient' | 'doctor' }[]
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

interface AuthProviderProps {
    children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    // Pre-defined test accounts for development - Use simpler emails
    const testAccounts = [
    { email: 'patient@test.com', password: 'password123', role: 'patient' as const },
    { email: 'doctor@test.com', password: 'password123', role: 'doctor' as const },
    { email: 'rejoice@test.com', password: 'test123', role: 'doctor' as const },
    { email: 'mary@test.com', password: 'mary123', role: 'doctor' as const },
    { email: 'rapheal@test.com', password: 'rapheal123', role: 'doctor' as const }
]
    // Load user from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('vitahealth_user')
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser))
            } catch (error) {
                console.error('Error parsing stored user:', error)
                localStorage.removeItem('vitahealth_user')
            }
        }
        setIsLoading(false)
    }, [])

    // Initialize with test accounts if no users exist
    useEffect(() => {
        const initializeTestAccounts = () => {
            console.log('Initializing test accounts...')
            const existingUsers = localStorage.getItem('vitahealth_users')

            if (!existingUsers) {
                console.log('No existing users found, creating test accounts...')
                // Create proper names for test accounts
                const initialUsers = testAccounts.map((account, index) => {
                    // Get name from email without domain
                    const emailName = account.email.split('@')[0]

                    // Format name properly
                    let name = emailName

                    if (account.role === 'doctor') {
                        // Remove "dr." prefix if present and capitalize
                        const cleanName = emailName.replace(/^dr\./i, '')
                        name = 'Dr. ' + cleanName.charAt(0).toUpperCase() + cleanName.slice(1)
                    } else {
                        // Capitalize first letter for patients
                        name = emailName.charAt(0).toUpperCase() + emailName.slice(1)
                    }

                    const userObj = {
                        id: `test-${index + 1}`,
                        name: name,
                        email: account.email,
                        password: account.password,
                        role: account.role,
                        createdAt: new Date().toISOString(),
                        // Add doctor-specific fields
                        ...(account.role === 'doctor' && {
                            specialization: 'General Physician',
                            licenseNumber: `LIC-${1000 + index}`
                        })
                    }

                    console.log(`Created user: ${userObj.email} with password: ${userObj.password}`)
                    return userObj
                })

                console.log('Saving initial users to localStorage:', initialUsers)
                localStorage.setItem('vitahealth_users', JSON.stringify(initialUsers))
                console.log('Test accounts initialized successfully')
            } else {
                console.log('Existing users found:', existingUsers)
                try {
                    const users = JSON.parse(existingUsers)
                    console.log('Parsed existing users:', users)

                    // Always ensure test accounts exist (for development)
                    const updatedUsers = [...users]
                    let addedNew = false

                    testAccounts.forEach((account, index) => {
                        const exists = users.some((u: any) => u.email === account.email)
                        if (!exists) {
                            console.log(`Adding missing test account: ${account.email}`)
                            const emailName = account.email.split('@')[0]
                            let name = emailName

                            if (account.role === 'doctor') {
                                const cleanName = emailName.replace(/^dr\./i, '')
                                name = 'Dr. ' + cleanName.charAt(0).toUpperCase() + cleanName.slice(1)
                            } else {
                                name = emailName.charAt(0).toUpperCase() + emailName.slice(1)
                            }

                            updatedUsers.push({
                                id: `test-new-${Date.now()}-${index}`,
                                name: name,
                                email: account.email,
                                password: account.password,
                                role: account.role,
                                createdAt: new Date().toISOString(),
                                ...(account.role === 'doctor' && {
                                    specialization: 'General Physician',
                                    licenseNumber: `LIC-NEW-${index}`
                                })
                            })
                            addedNew = true
                        }
                    })

                    if (addedNew) {
                        console.log('Saving updated users to localStorage')
                        localStorage.setItem('vitahealth_users', JSON.stringify(updatedUsers))
                    }
                } catch (error) {
                    console.error('Error parsing existing users:', error)
                    console.log('Reinitializing users due to corruption')
                    localStorage.removeItem('vitahealth_users')
                    initializeTestAccounts()
                }
            }
        }

        // Initialize on mount
        initializeTestAccounts()

        // Also log current state for debugging
        setTimeout(() => {
            console.log('=== CURRENT LOCALSTORAGE STATE ===')
            console.log('vitahealth_users:', localStorage.getItem('vitahealth_users'))
            console.log('vitahealth_user:', localStorage.getItem('vitahealth_user'))
            console.log('=== END STATE ===')
        }, 100)
    }, [])

    const getUsers = (): (User & { password: string })[] => {
        try {
            const users = localStorage.getItem('vitahealth_users')
            const parsed = users ? JSON.parse(users) : []
            console.log('getUsers() returned:', parsed.map((u: any) => ({ email: u.email, password: u.password })))
            return parsed
        } catch (error) {
            console.error('Error getting users:', error)
            return []
        }
    }

    const saveUsers = (users: (User & { password: string })[]) => {
        localStorage.setItem('vitahealth_users', JSON.stringify(users))
    }

    const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
        try {
            setIsLoading(true)
            console.log('🔐 Login attempt:', { email, password })

            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 500))

            const users = getUsers()
            console.log('📋 Available users in database:', users.map(u => ({
                email: u.email,
                password: u.password,
                role: u.role
            })))

            const foundUser = users.find(u => {
                console.log(`Checking user: ${u.email} == ${email} && ${u.password} == ${password}`)
                return u.email === email && u.password === password
            })

            if (!foundUser) {
                console.log('❌ User not found or password incorrect')
                console.log('Make sure you are using the correct test account:')
                console.log('- patient@test.com / password123')
                console.log('- doctor@test.com / password123')
                return { success: false, error: 'Invalid email or password' }
            }

            const { password: _, ...userWithoutPassword } = foundUser
            console.log('✅ Login successful:', userWithoutPassword)

            setUser(userWithoutPassword)
            localStorage.setItem('vitahealth_user', JSON.stringify(userWithoutPassword))
            console.log('💾 User saved to localStorage')

            return { success: true }
        } catch (error) {
            console.error('🚨 Login error:', error)
            return { success: false, error: 'Login failed. Please try again.' }
        } finally {
            setIsLoading(false)
        }
    }

    const register = async (userData: Omit<User, 'id' | 'createdAt'> & { password: string }): Promise<{ success: boolean; error?: string }> => {
        try {
            setIsLoading(true)

            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1000))

            const users = getUsers()

            // Check if user already exists
            if (users.find(u => u.email === userData.email)) {
                return { success: false, error: 'User with this email already exists' }
            }

            // Create new user
            const newUser: User & { password: string } = {
                ...userData,
                id: Date.now().toString(),
                createdAt: new Date().toISOString()
            }

            users.push(newUser)
            saveUsers(users)

            const { password: _, ...userWithoutPassword } = newUser
            setUser(userWithoutPassword)
            localStorage.setItem('vitahealth_user', JSON.stringify(userWithoutPassword))

            return { success: true }
        } catch (error) {
            return { success: false, error: 'Registration failed. Please try again.' }
        } finally {
            setIsLoading(false)
        }
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('vitahealth_user')
    }

    const value = {
        user,
        login,
        register,
        logout,
        isLoading,
        testAccounts
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}