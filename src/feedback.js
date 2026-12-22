import { httpsCallable } from 'firebase/functions'
import { functions } from './firebase'

// 운영자 메일로 보낸다. (functions/index.js의 sendFeedback)
export const sendFeedback = (title, content) => httpsCallable(functions, 'sendFeedback')({ title, content })
