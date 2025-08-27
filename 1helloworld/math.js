function add(x,y){
    return x+y;

}

function subtract(x,y){
    return x-y;
}

//module.exports=add;  single export

module.exports={add, subtract}; //this is multiple exporting using javascript object

//here we created these functions in this file and are exporting them so that any other file or function can use them by using "require" function

//its just like components in react where we create components seperately and then use them in other components or in App.jsx

{/* 
    exports.add=(x,y)=>{ return x+y};
    exports.sub=(x,y)=>{return x-y};

    //this is another way of multiple exports, but is not recommended
       */}