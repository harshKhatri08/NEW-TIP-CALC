 let billAmount = document.querySelector("#bill-amt");
 let tipPercentage = document.querySelector("#tip");
 let btn = document.querySelector("button");
 let result = document.querySelector("h2");

 btn.addEventListener("click",()=>{
    
    let userAmount =  Number(billAmount.value);
    let userTipPercentage = Number(tipPercentage.value);
    
    let tip = userAmount*userTipPercentage/100;
    
    let finalAmt = userAmount+tip;
    
    result.textContent = `Total : ${finalAmt}`;

});