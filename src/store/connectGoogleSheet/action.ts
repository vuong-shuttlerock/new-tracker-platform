import { async } from "@firebase/util"
import {instance} from "../axiosConfig"

export const googleSheet = {
    EXPORT_TO_MAIN_SHEET: 'EXPORT_TO_MAIN_SHEET',
    GOOGLE_SHEET_ALERT: 'GOOGLE_SHEET_ALERT',
    IMPORT_PROJECTS_LINK: 'IMPORT_PROJECTS_LINK'
}

////handle export to main sheet

export const exportToMainSheet = ()=> async(dispatch: any)=>{
    console.log("execute export to main sheet")
    try{
        const res = await instance.get(`/logs/api/export`);
        dispatch({type: googleSheet.GOOGLE_SHEET_ALERT, payload: {messenger: "Export successfully!", code: 200}})

    }catch(err){
        console.log(err)
        dispatch({type: googleSheet.GOOGLE_SHEET_ALERT, payload: {messenger: `Export error, please check protection sheet, alow this account "trackingservice@connect-nodejs.iam.gserviceaccount.com" access to edit !`, code: 403}})
    }
}

///handle add monthly project link
export const handleAddLink = (link: string)=> async(dispatch: any)=>{
    try{
        const res = await instance.post(`/logs/api/import_orderIn_link`, {url: link});
        dispatch({type: googleSheet.GOOGLE_SHEET_ALERT, payload: {messenger: "Import successfully!", code: 200}})
    }catch(err){
        console.log(err)
        dispatch({type: googleSheet.GOOGLE_SHEET_ALERT, payload: {messenger: "Opp somthing wrong, please try again", code: 404}})
    }
}