const accountId = 1234566
let accountEmail = "uditrao19@gmail.com"
var accountPassword = "12345"
accountCity = "Pune"
let accountState;

// accountId = 2 / /not allowed 

console.log(accountId)

//prefer not to use var coz of issue in block scope and funtional scope//

accountEmail = "uditrao@gmail.com"
accountPassword = "67890"
accountCity = "Mumbai"
 

console.table([ accountId, accountEmail, accountPassword, accountCity, accountState])

// var a = 10
// var a = 20
// console.log(a)
