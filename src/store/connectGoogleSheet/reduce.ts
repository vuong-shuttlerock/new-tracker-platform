import { googleSheet } from "./action"
const initialState = {
    alert: { messenger: ""},
}
  export default function reducer(state = initialState, action:any) {
    switch (action.type) {
        case googleSheet.GOOGLE_SHEET_ALERT:
            return {
                ...state,
                alert: action.payload
            }
        default:
            return state
    }
  }
