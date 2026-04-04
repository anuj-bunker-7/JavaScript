// object - key:value pair
let obj = {
    name : "Anuj",
    age : 21,
    branch : "AI-ML"
};
// Dot Notation - literally present inside the object
console.log(obj.name)
// Bracket Notation 
console.log(obj["name"])
let aa="name"
// obj.aa is wrong 
console.log(obj[aa]); //is correct

// Nesting and Deep Access
let  user={
    name:"Anuj",
    address:{
        city:"Sonipat",
        pin:"121001",
        location:{
            lng:23.3,
            lat:71.2,               
        },
    },
};
console.log(user.address.location.lng); //if error then check previous obj name

// object destructing
let {lat,lng}=user.address.location;
console.log(lat)
console.log(lng)

// looping
for(let key in obj){
    // console.log(key);
    // console.log(obj[key]);
    console.log(key,obj[key]);

}

// object.keys and entries
console.log(Object.keys(obj));
console.log(Object.entries(obj));

// spread operator and object.assign
// let obj2={...obj};
// console.log(obj2);

// object.assign
let obj3 = Object.assign({year:"3rd"},obj);
console.log(obj3);

// Deep Clone
let obj4 = {
     name:"Anuj",
    address:{
        city:"Sonipat",
        pin:"121001",
    }
};
// let obj5 = {...obj4};
// obj5.address.city="Jhajjar"; // changes city in object 4 also 
// console.log(obj4);
// console.log(obj5);
// beacuse in objects the nested objects give reffernce value not a copy

JSON.stringify(obj4); //string
console.log(obj4);
let obj5 = JSON.parse(JSON.stringify(obj4));
console.log(obj5);
obj5.address.city = "jhajjar";
console.log(obj5.address.city);
console.log(obj4.address.city); // city remains same due to JSON parse and stringify function

// optional chaining
console.log(obj4?.address?.cty); // optional if value not exist then no error 

// Computed Properties
let role="Admin"
let objj={
   name:"Anuj",
    address:{
        city:"Sonipat",
        pin:"121001",
    }, 
    [role]:"Anuj"
};
console.log(objj)