 const Card = (props:any)=>{
    const {bg, color, title, number, onClick, subData, unit} = props
   
    return (
        <div className={`${bg} card px-16 py-9 2xl:py-11 rounded-lg ${color} cursor-pointer hover:drop-shadow-md relative card-overview group hover:z-[90]` } onClick = {onClick}>
            <p className={`font-bold text-4xl tracking-wider `}> { `${number.toString().padStart(2, "0")}${unit ? unit: ""}`}</p>
            <p> {title} </p>
            {
                (subData?.length > 0) &&
                <div className={`absolute max-w-max max-h-max top-full mt-1 left-0 rounded ${bg} bg-opacity-80 py-3 px-5 hidden group-hover:block`}>
                    {
                       subData.map((val:any, key:number) => <li className={`text-left `} key= {key}>{val.email}</li>)
                    }
                </div>
            }
           
        </div>
    )
}
export default Card