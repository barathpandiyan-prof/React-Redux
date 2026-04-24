import {configureStore} from '@reduxjs/toolkit'
// const { createLogger } = require('redux-logger')
// const logger = createLogger()

import cakeReducer from '../features/cake/cakeSlice'
import iceCreamReducer from '../features/icecream/icecreamSlice'
import userReducer from '../features/user/userSlice'

const store = configureStore({
    reducer : {
        cake: cakeReducer,
        icecream : iceCreamReducer,
        user : userReducer,
    },
    // middleware : (getDefaultMiddleware) => getDefaultMiddleware().concat(logger)
    
})


export default store