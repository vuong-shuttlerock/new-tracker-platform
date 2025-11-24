import {type } from "./action"
const initialState = {
    current: {
        abc: "hello world"
    },
    isOverlay: false

}
  export default function reducer(state = initialState, action:any) {
    switch (action.type) {
        case type.OVERLAY : 
            return {
                ...state,
                isOverlay: action.payload
            }
     
        default:
            return state
    }
  }