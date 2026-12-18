    // write the come basic code in typescript

export{}

                 // define the type of variable creating time 
// let num : number = 10;
// console.log(num)

                  // if you not define the type name of variable then auto define the type of variable
// let b = "sumant"
// console.log(b)


                 // Use of any type of variable
// let num: any = 20  // any is allow the all variable data type
// num = "sumant";
// num = 50
// console.log(num)                 


                    // Create the array
// let arr = [10,20,25,30]  // bydefault create datatype that is number
// arr.push(100)
// arr.push("sumant") // error because this is number type of array
// console.log(arr)  


// let arr:any[] = [10,50,30]   // this is allow the all datatype variable 
// arr.push("sumant")
// arr.push(true)
// console.log(arr)


// let arr1 = [10,"sumant",30,"yadav"]  // bydefault create the datatype that means this is number and string
// arr1.push(60)
// arr1.push("kumar")
// arr1.push(true) // error because this is boolean datatype so this is not allow
// console.log(arr1)


                             // Create Object
// let user = {     // bydefault create the datatype of all variable 
//     name : "sumant",
//     age : 21,
//     ispresent : true
// }                             
// user.name = 21 // error, because name is already create dtatype this is string datatype
// user.age = 20
// console.log(user)

            // manually define the datatype of all variable
// let user:{
//     name : string
//     age : number;
//     ispresent : boolean;
// } = {
//     name : "sumant",
//     age : 21,
//     ispresent : true
// } 
// console.log(user)    


                         // Create Function
// function add(num1:number, num2:number):number {
//     return num1+num2
// }  

// function add(num1:number, num2 = 0, num3 = 0):number {  // default value of num1 and num2 is 0
//     return num1+num2+num3
// }

// console.log(add(5))
// console.log(add(2,3))
// console.log(add(5,8,6))

// function mul(...nums : number[]){
//     return nums.reduce((a , mul) => a*mul,1)
// }

// console.log(mul(10,2,3))
// console.log(mul(10,1,2,3))
// console.log(mul(1,2,6,4,1,2,2,3))
// console.log(mul(0,20,56,78))


                         // how to create any optional field
// let person: {name:string, age:number, ispresent?:boolean} = {
//     name : "sumnat",
//     age : 21
// }           
// console.log(person)

    
