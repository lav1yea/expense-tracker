let expenseInput= document.getElementById("expenseInput");
let amountInput= document.getElementById("amountInput");


let total = 0;
document.getElementById("submit").addEventListener("click", (e) => {
    e.preventDefault();



     let expenseName = expenseInput.value;
     let expenseAmount = parseFloat(amountInput.value);

     if(!expenseName || isNaN(expenseAmount)){
        alert("Please enter valid expense name and amount.");
        return;
     }

     let newListItem= document.createElement("li");
    newListItem.textContent = expenseName + ": $" + expenseAmount;
    //for storing data attributes
    newListItem.dataset.name = expenseName;
    newListItem.dataset.amount = expenseAmount;

    document.getElementById("expenseList").appendChild(newListItem);
   total= total + expenseAmount;
    document.getElementById("totalAmount").textContent = "Total Expense: $" + total;

    expenseInput.value = "";
    amountInput.value= "";
});
  
        


document.getElementById("clear").addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("expenseList").innerHTML = "";
    total=0;
    document.getElementById("totalAmount").textContent = "Total Expense: $" + total;
});



document.getElementById("delete").addEventListener("click", (e) => {
    e.preventDefault();


     let expenseName = expenseInput.value;
     let expenseAmount = parseFloat(amountInput.value);
     if(!expenseName || isNaN(expenseAmount)){
        alert("Please enter valid expense name and amount.");
        return;
     }
       // Find the first matching <li>
    let items = expenseList.getElementsByTagName("li");
    let found = false;

    for (let i = 0; i < items.length; i++) {
        let li = items[i];
        if (li.dataset.name === expenseName && parseFloat(li.dataset.amount) === expenseAmount) {
            // Match found, remove it
            li.remove();
            total -= expenseAmount;
            totalAmount.textContent = `Total Expense: $${total}`;
            found = true;
            break; // remove only the first match
        }
    }

    if (!found) {
        alert("No matching expense found.");
    }

    // Clear inputs
    expenseInput.value = "";
    amountInput.value = "";
});

   

