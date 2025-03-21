function sendNotification(email){
    if(email.includes("@") === false){
        return "Invalid Email"
    }
    else{
        let [userName, domainName] = email.split("@")
        let out = userName + " sent you an email from " + domainName
        return out
    }
}
