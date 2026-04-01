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

// Reduce-Method
