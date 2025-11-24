import { orders } from "./action"
const initialState = {
    current: 
            {
                id:"",
                name: "",
                region: "",
                deliverable: "",
                extraDeliverable: "",
                order_type: ""
            }
    ,
    regions: [],
   data: []

}
  export default function reducer(state = initialState, action:any) {
    switch (action.type) {
        case orders.GET_REGIONS: 
            return {
                ...state,
                regions: action.payload
            }
        case orders.ADD_ORDER:{
            return {
                ...state,
                current: action.payload
            }
        }
        default:
            return state
    }
  }
