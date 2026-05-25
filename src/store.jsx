import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export const mockRequests = [
  {
    id: '1',
    subject: 'Chemistry',
    topic: 'Stoichiometry & Mole Concept',
    grade: '11th Grade',
    district: 'Austin ISD',
    state: 'Texas',
    urgency: 'Today',
    reward: 'payment',
    amount: 18,
    postedAt: '12 min ago',
    description: 'Struggling with limiting reagents. Need someone to walk me through 3-4 practice problems.',
  },
  {
    id: '2',
    subject: 'Mathematics',
    topic: 'Calculus — Related Rates',
    grade: '12th Grade',
    district: 'Dallas ISD',
    state: 'Texas',
    urgency: 'This week',
    reward: 'hours',
    amount: null,
    postedAt: '1 hr ago',
    description: 'AP Calc exam on Friday. Need help understanding the ladder sliding down a wall type problems.',
  },
  {
    id: '3',
    subject: 'Physics',
    topic: 'Momentum & Collisions',
    grade: '10th Grade',
    district: 'Houston ISD',
    state: 'Texas',
    urgency: 'Tomorrow',
    reward: 'payment',
    amount: 22,
    postedAt: '2 hr ago',
    description: 'Quiz tomorrow on elastic vs inelastic collisions. Need a quick 30 min session.',
  },
  {
    id: '4',
    subject: 'Biology',
    topic: 'DNA Replication & Transcription',
    grade: '10th Grade',
    district: 'San Antonio ISD',
    state: 'Texas',
    urgency: 'This week',
    reward: 'hours',
    amount: null,
    postedAt: '3 hr ago',
    description: 'Getting confused between transcription and translation steps. Visual explanation would help.',
  },
  {
    id: '5',
    subject: 'Chemistry',
    topic: 'Equilibrium & Le Chatelier\'s Principle',
    grade: '12th Grade',
    district: 'Austin ISD',
    state: 'Texas',
    urgency: 'Today',
    reward: 'payment',
    amount: 25,
    postedAt: '5 hr ago',
    description: 'AP Chem test tomorrow. Need someone who really understands equilibrium shifts.',
  },
]

export const SUBJECTS = [
  'Mathematics', 'Chemistry', 'Physics', 'Biology',
  'English', 'History', 'Computer Science', 'Economics',
  'Spanish', 'French', 'Psychology', 'Statistics',
]

export const STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California',
  'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas',
  'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts',
  'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana',
  'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
  'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma',
  'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
]

export const GRADES = [
  '6th Grade', '7th Grade', '8th Grade', '9th Grade',
  '10th Grade', '11th Grade', '12th Grade',
]

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [requests, setRequests] = useState(mockRequests)

  const addRequest = (req) => {
    setRequests(prev => [{ ...req, id: Date.now().toString(), postedAt: 'Just now' }, ...prev])
  }

  return (
    <AppContext.Provider value={{ user, setUser, requests, addRequest }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
