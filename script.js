// =====================================
// EcoVision AI Waste Detection
// Teachable Machine AI
// =====================================


const MODEL_URL =
"https://teachablemachine.withgoogle.com/models/VkY-h5iBTF/";


let model;
let selectedImage = null;



const fileInput = document.getElementById("file");
const preview = document.getElementById("preview");



// ================= LOAD MODEL =================

async function loadModel(){

    try{

        console.log("Loading AI Model...");

        model = await tmImage.load(
            MODEL_URL + "model.json",
            MODEL_URL + "metadata.json"
        );


        console.log("AI Model Loaded");


    }

    catch(error){

        console.log(error);

        alert("AI Model loading failed");

    }

}


loadModel();





// ================= IMAGE UPLOAD =================


fileInput.addEventListener("change",function(){


    let file=this.files[0];


    if(file){

        selectedImage=file;


        preview.src=
        URL.createObjectURL(file);


        preview.style.display="block";

    }


});






// ================= DETECT =================


async function scanWaste(){



if(!selectedImage){

alert("Please upload waste image");

return;

}



if(!model){

alert("AI model is loading. Wait few seconds");

return;

}




let prediction =
await model.predict(preview);



let highest =
prediction[0];



for(let i=1;i<prediction.length;i++){


if(prediction[i].probability >
highest.probability){


highest=prediction[i];


}


}




let waste =
highest.className.toLowerCase();



let confidence =
(highest.probability*100).toFixed(2);




document.getElementById("result")
.style.display="block";



document.getElementById("type")
.innerHTML=waste;



document.getElementById("confidence")
.innerHTML=confidence+"%";



showDetails(waste);



}







// ================= DETAILS =================


function showDetails(type){



let data={



"plastic waste":{

category:"Recyclable Waste",

recycling:"Send to plastic recycling center",

impact:"Reduces plastic pollution",

solution:"Reuse and recycle plastic items"


},



"paper waste":{

category:"Recyclable Waste",

recycling:"Send paper for recycling",

impact:"Saves trees and resources",

solution:"Reuse paper products"


},




"electronic waste":{

category:"E-Waste",

recycling:"Send to authorized e-waste center",

impact:"Prevents toxic pollution",

solution:"Recycle electronics safely"


},




"textile waste":{

category:"Fabric Waste",

recycling:"Donate or textile recycling",

impact:"Reduces clothing pollution",

solution:"Reuse old clothes"


},




"organic waste":{

category:"Biodegradable Waste",

recycling:"Convert into compost",

impact:"Creates natural fertilizer",

solution:"Separate wet waste"


}



};




let result =
data[type];



if(!result){

result={

category:"Waste Material",

recycling:"Follow recycling rules",

impact:"Protect environment",

solution:"Reduce, reuse, recycle"


};

}





document.getElementById("category")
.innerHTML=result.category;



document.getElementById("recycling")
.innerHTML=result.recycling;



document.getElementById("impact")
.innerHTML=result.impact;



document.getElementById("solution")
.innerHTML=result.solution;



}