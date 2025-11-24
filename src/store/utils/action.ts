
export const type = {
    OVERLAY:  'OVERLAY'
}

//increanebt
export const showOverlay = (state: Boolean)=>{
    return {
        type: type.OVERLAY,
        payload: state
    }
}
