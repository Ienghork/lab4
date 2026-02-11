function leap_year(){
    let year=prompt("enter a year");
    let pyear=document.getElementById("year");
    if((year%4==0 &&year%100!==0)|| year%400===0) {
        pyear.innerHTML=year + " is a leap year.";
    }
   else{
    pyear.innerHTML=year + " is not a leap year";
   }
}
function display_colors(){
let mycolor = ["Red", "Green", "White", "Black"];
let p_fruit=document.getElementById("color")
p_fruit.innerHTML=" " ;
let len = mycolor.length;
 for (let i=0; i<len; i++){
    p_fruit.innerHTML += mycolor[i] + " "; 

}
}
function current_time(){
    // Ask the user to enter an hour
    let time = parseInt(prompt("Enter the hour (0-23):"));
    let pgreeting = document.getElementById("greeting");

    // Validate input
    if (isNaN(time) || time < 0 || time > 23) {
        pgreeting.innerHTML = "Please enter a valid hour (0-23).";
        return;
    }

    // Determine greeting
    if (time < 12){
        pgreeting.innerHTML = "Good Morning";
    }   
    else if (time < 17){
        pgreeting.innerHTML = "Good Afternoon";
    }  
    else if (time < 21){
        pgreeting.innerHTML = "Good Evening";
    }  
    else{
        pgreeting.innerHTML = "Good Night";
    }   
}
function caesarCipher() {

    let userText = document.getElementById("plain_text").value;
    let userShift = parseInt(document.getElementById("shift").value);
    let result = "";

    
    let caesar = document.getElementById("encryption");

    for (let i = 0; i < userText.length; i++) {
        let char = userText[i];

        if (char >= 'A' && char <= 'Z') {
            let code = char.charCodeAt(0);
            let shifted = ((code - 65 + userShift) % 26) + 65;
            result += String.fromCharCode(shifted);

        } else if (char >= 'a' && char <= 'z') {
            let code = char.charCodeAt(0);
            let shifted = ((code - 97 + userShift) % 26) + 97;
            result += String.fromCharCode(shifted);

        } else {
            result += char;
        }
    }

    caesar.innerHTML = "Encrypted to: " + result;
}
