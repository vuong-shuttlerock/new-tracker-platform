import { stat } from "fs"
import { status } from "./action"
const initialState = {
    data: []

}
  export default function reducer(state = initialState, action:any) {
    switch (action.type) {
        case status.GET: 
            return {
                ...state,
                data: action.payload
            }
        default:
            return state
    }
  }