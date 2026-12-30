'use client'

import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth'
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import { auth, db, googleProvider } from '@/lib/firebase'
import { handleFirestoreError, OperationType } from '@/lib/firestore-errors'

export interface UserProfileData {
  uid: string
  fullName: string
  email: string
  dateOfBirth?: string
  qualification?: string
  gender?: string
  preferredForce?: string
  lastEligibleSlugs?: string[]
  lastCheckedAt?: string
  createdAt?: Timestamp
  updatedAt?: Timestamp
}

interface AuthContextValue {
  user: User | null
  profile: UserProfileData | null
  authReady: boolean
  signInWithGoogle: () => Promise<User>
  logOut: () => Promise<void>
  refreshProfile: () => Promise<void>
  saveEligibilityProfile: (data: {
    dateOfBirth: string
    qualification: string
    gender: string
    preferredForce: string
    lastEligibleSlugs: string[]
  }) => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

async function ensureUserProfile(user: User): Promise<UserProfileData | null> {
  const ref = doc(db, 'users', user.uid)
  try {
    const snap = await getDoc(ref)
    if (snap.exists()) {
      return snap.data() as UserProfileData
    }
    const payload = {
      uid: user.uid,
      fullName: (user.displayName || 'Defence Aspirant').slice(0, 120),
      email: (user.email || 'user@example.com').slice(0, 254),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }
    await setDoc(ref, payload)
    const createdSnap = await getDoc(ref)
    return createdSnap.exists() ? (createdSnap.data() as UserProfileData) : null
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`)
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<UserProfileData | null>(null)
  const [authReady, setAuthReady] = useState(false)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser)
      if (nextUser && nextUser.emailVerified) {
        try {
          const loaded = await ensureUserProfile(nextUser)
          setProfile(loaded)
        } catch {
          setProfile(null)
        }
      } else {
        setProfile(null)
      }
      setAuthReady(true)
    })
    return unsubscribe
  }, [])

  const refreshProfile = useCallback(async () => {
    if (!auth.currentUser) return
    const ref = doc(db, 'users', auth.currentUser.uid)
    try {
      const snap = await getDoc(ref)
      if (snap.exists()) {
        setProfile(snap.data() as UserProfileData)
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${auth.currentUser.uid}`)
    }
  }, [])

  const handleSignIn = useCallback(async () => {
    const cred = await signInWithPopup(auth, googleProvider)
    if (cred.user.emailVerified) {
      try {
        const loaded = await ensureUserProfile(cred.user)
        setProfile(loaded)
      } catch {
        // Error already logged by handleFirestoreError
      }
    }
    return cred.user
  }, [])

  const handleSignOut = useCallback(async () => {
    await signOut(auth)
    setProfile(null)
  }, [])

  const saveEligibilityProfile = useCallback(
    async (data: {
      dateOfBirth: string
      qualification: string
      gender: string
      preferredForce: string
      lastEligibleSlugs: string[]
    }) => {
      const current = auth.currentUser
      if (!current) return
      const ref = doc(db, 'users', current.uid)
      try {
        const snap = await getDoc(ref)
        const nowIso = new Date().toISOString()
        const updatePayload = {
          dateOfBirth: data.dateOfBirth.slice(0, 10),
          qualification: data.qualification,
          gender: data.gender,
          preferredForce: data.preferredForce,
          lastEligibleSlugs: data.lastEligibleSlugs.slice(0, 20),
          lastCheckedAt: nowIso,
          updatedAt: serverTimestamp(),
        }
        if (snap.exists()) {
          await updateDoc(ref, updatePayload)
        } else {
          await setDoc(ref, {
            uid: current.uid,
            fullName: (current.displayName || 'Defence Aspirant').slice(0, 120),
            email: (current.email || 'user@example.com').slice(0, 254),
            ...updatePayload,
            createdAt: serverTimestamp(),
          })
        }
        const fresh = await getDoc(ref)
        if (fresh.exists()) {
          setProfile(fresh.data() as UserProfileData)
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `users/${current.uid}`)
      }
    },
    [],
  )

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        signInWithGoogle: handleSignIn,
        logOut: handleSignOut,
        refreshProfile,
        saveEligibilityProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
