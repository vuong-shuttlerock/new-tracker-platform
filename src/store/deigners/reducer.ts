import { designer } from "./action"
export interface DESIGNER{
    id? : string,
    name: string,
    email: string,
    role: string,
    src_id: string,
    access_role: string
}
const initialState = {
    current : {
        id : "",
        name: "",
        email: "",
        role: "",
        src_id: "",
        access_role: ""
    },
    data: [],
    roles: [],
    submitType : {isShow: false, type: 'add'},
    alert: { messenger: ""},

}
  export default function reducer(state = initialState, action:any) {
    switch (action.type) {
        case designer.ADD_DESIGNER :
            var clone = JSON.parse(JSON.stringify(state));
            clone.data.unshift(action.payload)
            return clone
        case designer.GET_ROLES : 
            return {
                ...state,
                roles: action.payload
            }
        case designer.TOGGLE_ADD:
            
            return {
                ...state,
                submitType: action.payload
            }
        case designer.GET_DESIGNERS:
            return {
                ...state,
                data: action.payload
            }
        case designer.REMOVE_DESIGNER:
            return {
                ...state,
                data: action.payload
            }
        case designer.CURRENT_DESIGNER:
            return{
                ...state,
                current: action.payload
            }
        case designer.UDDATE_DESIGNER:
            return {
                ...state,
                data: action.payload
            }
        case designer.ALERT_DESIGNER_ADMIN:
            return {
                ...state,
                alert: action.payload
            }
        default:
            return state
    }
  }