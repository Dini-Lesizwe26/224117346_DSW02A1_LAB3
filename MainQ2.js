//Question1
// this must tracck the number of deleted items
let totalRemovedItems = 0;  


//Add and remove buttons event listeners...
document.getElementById("add").addEventListener("click", addItem);
document.getElementById("remove").addEventListener("click", removeItem);

// Function to add an item to the to-do list
function addItem() {
    let itemInput = document.getElementById("item");//Gets and stores the textbox element inside inputitem
    let itemText = itemInput.value.trim(); //Gets what the user has typed and trims the spaces 

    if (itemText !== "")//checking if the input is empty 
     {
        let list = document.getElementById("list"); //finds the ul element where items will be added and creates a new list
        // Create a new list item element
        let listItem = document.createElement("li");
        // Insert the user's text inside the list item
        listItem.innerText = itemText;
        // Add the new list item to the list
        list.appendChild(listItem);
        // Apply alternating colors to the list items
        applyColors(list);
    }
    // Clears the textbox after adding the item
    itemInput.value = "";
}


// Function to remove an item from the list
function removeItem() {

    // Get the input textbox
    let itemInput = document.getElementById("item");

    // Get the text typed by the user, remove spaces and convert to lowercase
    let itemText = itemInput.value.trim().toLowerCase();

    // Get the list element
    let list = document.getElementById("list");

    // Get all list items inside the list
    let listItems = list.getElementsByTagName("li");

    // Variable to track whether an item was removed
    let itemRemoved = false;

    // Loop through all list items
    for (let i = 0; i < listItems.length; i++) {

        // Check if the list item text matches the text entered by the user
        if (listItems[i].innerText.trim().toLowerCase() === itemText) {

            // Store the text of the removed item
            let removedItemText = listItems[i].innerText;

            // Remove the list item from the list
            list.removeChild(listItems[i]);

            // Try to find the paragraph that displays the removed item
            let removedTextElement = document.getElementById("removed-text");

            // If the paragraph does not exist, create it
            if (!removedTextElement) {
                removedTextElement = document.createElement("p");
                removedTextElement.id = "removed-text";

                // Add the paragraph to the webpage
                document.body.appendChild(removedTextElement);
            }

            // Display the removed item in red and the number of removed items in green
            removedTextElement.innerHTML =
                `<b style="color: red">${removedItemText}</b> 
                 <span style="color: green">(${++totalRemovedItems} items removed)</span>`;

            // Update the heading to show how many items were removed
            document.querySelector("h1").innerText =
                `My To-Do List (${totalRemovedItems} items removed)`;

            // Mark that an item was removed
            itemRemoved = true;

            // Reapply alternating colors after removing an item
            applyColors(list);

            // Stop the loop since the item has been found
            break;
        }
    }

    // If the item was not found in the list, show an alert message
    if (!itemRemoved) {
        alert("Item not found in the list!");
    }

    // Clear the textbox after attempting to remove an item
    itemInput.value = "";
}


// Function to apply alternating colors to the list items
function applyColors(list) {

    // Get all list items
    let listItems = list.getElementsByTagName("li");

    // Loop through each list item
    for (let i = 0; i < listItems.length; i++) {

        // If the item position is even, make the background yellow
        if ((i + 1) % 2 === 0) {
            listItems[i].style.backgroundColor = "yellow";
        } 
        // Otherwise make it white
        else {
            listItems[i].style.backgroundColor = "white";
        }
    }
}