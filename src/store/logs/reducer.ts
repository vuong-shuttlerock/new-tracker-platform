import { orders } from "../orders/action"
import { logs } from "./action"
const initialState = {
    current: [
            // {
            //     name: "",
            //     status: "",
            //     region: "",
            //     started: new Date(),
            //     ended: new Date(),
            //     hours: 0,
            //     order_type: "",
            //     note: "",
            //     deliverables: 0,
            //     extraDeliverables: 0,
             
            // }
    ],   
    orders: [],
    data: [],
    trackingDate: new Date(),
    action: {type: "Submit"},
    alert: { messenger: ""},
    missingDate : [],
    isOrderForm: false,
    isLoading: true,

}
  export default function reducer(state = initialState, action:any) {
    switch (action.type) {
        case logs.CURRENT: 
            return {
              ...state,
              current: action.payload
            }
        // case logs.SEARCH:
        //     return {
        //         ...state,
        //         orders : action.payload
        //     }
        case logs.GET_ORDER_SHEET_LIST:
            return {
                ...state,
                orders : action.payload
            }
        case logs.NOTE:
            return{
                ...state,
                isNote: action.payload

            }
        case logs.ADD_LOGS:
            var clone = JSON.parse(JSON.stringify(state));
            const data = clone.data
            data.unshift(action.payload);
            return {
                ...state,
                data
            }
        case logs.GET_LOGS:
            return{
                ...state,
                data: action.payload
            }
        case logs.TRACKING_DATE:
            return {
                ...state,
                trackingDate: action.payload
            }
        case logs.UPDATE_LOG:
           return {
                ...state,
                data: action.payload
           }
        case logs.ACTION_LOG:
            return{
                ...state
                ,action: action.payload
            }
        case logs.LOG_ALERT:
            return{
                ...state,
                alert: action.payload
            }
        case logs.MISSING_LOGS_DATA:
            return{
                ...state,
                missingDate: action.payload
            }
        case logs.ADD_ORDER:
            var clone = JSON.parse(JSON.stringify(state));
            const {orders} = clone
            orders.push(action.payload)
            return{
                ...state,
                orders: orders
            }
        case logs.TOOGLE_SHOW_ORDER_FORM:
            return{
                ...state,
                isOrderForm: action.payload
            }
        case logs.LOADING:
            return {
                ...state,
                isLoading: action.payload
            }
        default:
            return state
    }
  }