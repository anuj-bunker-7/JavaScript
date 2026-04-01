//  Methods
let arr=[1,2,3,4,5]

// Push-Method
arr.push(700);
console.log(arr);

// Pop-Method
arr.pop(); //remove last element
console.log(arr);

// Shift-Method
arr.shift(); //remove start element
console.log(arr);

// Unshift-Method
arr.unshift(0); //add value in the start
console.log(arr);

// Splice-Method
arr.splice(2,1) // (index,how many value to be removed)
console.log(arr)

// Slice-Method
console.log(arr.slice(0,3)); //its gives a copy and give value from (index,index-1) like 0-2 if(0,3)

// Reverse-Method
let arr1=[2,342,4,54,6,7,3,56,4]
arr1.reverse(); // whole array get its mirror image
console.log(arr1);

//Sort-Method
arr1.sort(function(a,b){
    return a-b; // ascending order if b-a then descending order
});
console.log(arr1);

// foreach-method
arr1.forEach(function(val){
    console.log(val+5);
})

// Map-Method it is used when new array is created from previous array(map = blank array)
let newarr = arr1.map(function(val){
    return 12; //map return is complusary if not then undefined is returned as value
})
console.log(newarr);

// Filter-Method
let newarr1=arr1.filter(function(val){
    if(val>10) return true;  //if ture then val goes to new array otherwise it val doesn't goes to new array
});
console.log(newarr1)

// Reduce-Method array reduce into single value
let arr2=[1,2,3,4,4,5,6];
let ans = arr2.reduce(function(accumulator,val){
        return accumulator+val;
},0);
console.log(ans)


// Find-Method only first matched value 
va=arr2.find(function(val){
    return val==1;
});
console.log(va)

// Some-Method if condition macthed then true
let arr3=[78,80,86,85,84]
let marks=arr3.some(function(val){
    return val>85;
});
console.log(marks)

// Every-Method if sigle value not matched the condition then false
let mark=arr3.every(function(val){
    return val>80;
});
console.log(mark)

// Destructuring-Method
let arr4=[1,2,3,4,5,6,7];
let [a,,,b]=arr4;
console.log(a,b);

// Spread-Method
// let arr5=arr4 arr5 changes change in arr4 its a reference value
let arr5=[...arr4] // copy  if we change value in arr5 then there is no change in arr4
console.log(arr5)
