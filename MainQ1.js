
//QUESTION1
//Getting variables from an html page 

let sentence = document.getElementById("sentence");
let sent_count = document.getElementById("sent-count");
let Execute = document.getElementById("Execute");
let words = document.getElementById("words");
let count = document.getElementById("count");


// function to execute when done clicking  

document.getElementById("Execute").onclick = function(){
    //Displaying the word
    // let words = `Words : ${words}`
    // output.innerHTMl = words

    //getting the sentence from the textbox and storing it 
    let sentence= document.getElementById("sentence").value;

    //removing the special characters 
    sentence = sentence.replace(/[^\w\s]/g,"");

    //spliting the sentence into words 
    let words = sentence.split(" ");
    //Counting the words
    let count = words.length;

    //display words underlined
    let output = "";

        for(let i = 0; i < words.length; i++) {
        output += "<u>" + words[i] + "</u><br>";
    }
     // Show words
    document.getElementById("Execute").innerHTML = Execute;

    // Show word count
    document.getElementById("count").innerHTML = count;

    //words = Sentenceinput;
};

// // function to display the sentence
// function displaySentence(){
//     let words = `Words : ${words}`
//     output.innerHTMl = words
// }

// form.addEventListener("execute", function(event){

//     event.preventDefault();
//     // getting inputs and storing them 
//     let Sentenceinput= document.getElementById("sentence").value;

//     words = Sentenceinput;

//     displaySentence();

// })

