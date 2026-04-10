import { BaseRowDef } from "@angular/cdk/table";

/*for - used for itrating numeric/string with index Based
for of - value based 
for in - will use for object
for-each- used for array only- with index */

 const numbers = [10,20,30,40,50]
const name = ["Jega","Meena",'akalya','suguna']

const memberName ="Jegadeesh Chandru"

const obj1={name:"Jegadeesh",
    Designation:"System Analys",
    Role: "Software Tester"
}

name.forEach((value,index)=>{
    console.log(value,index)
})

// for(let i=0;i>memberName.length;i--){
// console.log(i,memberName[i])
// // break;
// }

//  for(let i=0;i<memberName.length;i++)
//     console.log(i,memberName[i])

// for(let i=0;i<name.length;i++)
//     console.log(i,name[i])

// for(let names of name)
//     console.log(names)

// for(let empDet in obj1)
//     console.log(empDet,obj1[empDet])

