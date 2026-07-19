function checkEnvironment(){


let place =
document.getElementById("location").value;


if(place==""){

alert("Enter location");

return;

}



document.querySelector(".environment-result")
.style.display="block";



document.getElementById("place")
.innerHTML=place;



// Demo AI values

document.getElementById("temp")
.innerHTML="32 °C";


document.getElementById("humidity")
.innerHTML="65%";


document.getElementById("air")
.innerHTML="Good (AQI 45)";


document.getElementById("status")
.innerHTML=
"🌱 Healthy Environment";



}