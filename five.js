function waitingTime(waitingTimes  , serialNumber){
    if(Array.isArray(waitingTimes) && typeof serialNumber === "number"){
        if(waitingTimes.length < serialNumber){
            let sum =0;
            for(let arrSum of waitingTimes){
                sum += arrSum
            }
            let arrAvg = Math.round(sum / waitingTimes.length)
            let setSerial = serialNumber - 1
            let prevPerson = setSerial - waitingTimes.length
            let waitTime = arrAvg*prevPerson
            return waitTime
        }
        else{
            return false
        }
        
    }
    else{
        return "Invalid Input"
    }
}






