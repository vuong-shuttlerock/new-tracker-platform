export const countWeekdays = ()=>{
    const d  = new Date()
    var date = new Date(d.getFullYear(), d.getMonth(), 1);
    var days = [];
    while (date.getMonth() === d.getMonth()) {

        // Exclude weekends
        var tmpDate = new Date(date);            
        var weekDay = tmpDate.getDay(); // week day
        var day = tmpDate.getDate(); // day

        if (weekDay%6) { // exclude 0=Sunday and 6=Saturday
            days.push(day);
        }

        date.setDate(date.getDate() + 1);
    }
   
    return days.length
}
