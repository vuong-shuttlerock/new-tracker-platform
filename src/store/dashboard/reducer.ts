import { stat } from "fs"
import { dashboard } from "./action"
const initialState = {
    totalDesigner: [],
    status : [],
    totalHours: 0,
    revisions: [],
    isShowIE: false
}
  export default function reducer(state = initialState, action:any) {
    switch (action.type) {
        case dashboard.GET_TOTAL_DESIGNERS: 
            return {
                ...state,
                totalDesigner: action.payload
            }
        case dashboard.GET_NUMNER_STATUS:
            return {
                ...state,
                status: action.payload
            }
        case dashboard.GET_TOTAL_HOURS:
            return{
                ...state,
                totalHours: action.payload[0]?.totalHours? action.payload[0]?.totalHours: 0
            }
        case dashboard.GET_REVISIONS :
            return{
                ...state,
                revisions: action.payload
            }
        case dashboard.GET_REVISONS_BY_TIME:
            return{
                ...state,
                revisions: action.payload
            }
        case dashboard.TOOGLE_SHOW_EXPORT_IMPORT_TASK:
            return{
                ...state,
                isShowIE: action.payload
            }
        default:
            return state
    }
  }
