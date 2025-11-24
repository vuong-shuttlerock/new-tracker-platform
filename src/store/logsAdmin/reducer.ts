import { orders } from "../orders/action"
import { LOGS_ADMIN } from "./action"
const initialState = {

    current: {
       
    },
    data: [],
    action: {type: "Submit", },
    alert: { messenger: "", code: null},
    isOrderForm: false,
}
  export default function reducer(state = initialState, action:any) {
    switch (action.type) {
        
        case LOGS_ADMIN.GET_LOGS:
            return {
                ...state,
                data: action.payload
            }
        case LOGS_ADMIN.ADD_DESIGNER_LOGS:
            var clone = JSON.parse(JSON.stringify(state));
            const data = clone.data
            data.unshift(action.payload);
            return {
                ...state,
                data
            }
        case LOGS_ADMIN.ALERT:
            return{
                ...state,
                alert: action.payload
            }
        case LOGS_ADMIN.CURRENT:
            return{
                ...state,
                current: action.payload
            }
        case LOGS_ADMIN.ACTION_LOG:
            return{
                ...state,
                action: action.payload
            }
        case LOGS_ADMIN.UPDATE_LOG: 
            return {
                ...state,
                data: action.payload
            }
        case LOGS_ADMIN.REMOVE_LOG:
            return{
                ...state,
                data: action.payload
            }
        case LOGS_ADMIN.TOOGLE_SHOW_ORDER_FORM:
            return{
                ...state,
                isOrderForm: action.payload
            }
        default:
            return state
    }
  }