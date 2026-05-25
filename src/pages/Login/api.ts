import Https from '@/utils/Https'

export const loginReq = params => Https.post('/auth/login', params)
export const loginByCodeReq = params => Https.post('/loginByCode', params, true)

