let contener3 = document.getElementById("contener3");
let body3  = document.getElementById("body3");
let read3 = document.getElementById("read3");
let boxes = document.getElementById("boxes");
let read2 = document.getElementById("read2");
let h1 = document.getElementById("h1");
let btn1 = document.getElementById("btn1");
let body4 = document.getElementById("body4");
let contener4 = document.getElementById("contener4");
let contener5 = document.getElementById("contener5");
let boxes4 = document.getElementById("boxes4");
let read4 = document.getElementById("read4");
let read5 = document.getElementById("read5");
let button2 = document.getElementById("button2");






function photo(src)
{
    read2.innerHTML = `<img src="${src}" style="width: 150px;">`;
    read2.style.marginLeft="600px"
    read2.style.boxShadow= " 0px 0px 50px 0px rgba(0,0,0,0.3) "
    read2.style.marginTop="0px"
    read2.style.marginBottom="200px"
    read2.style.paddingLeft="100px"
    read2.style.paddingRight="100px"

   

    read3.style.boxShadow= " 20px 15px 30px 30px rgba(0,0,0,0.3) "
    read3.style.alignItems="center"
    read3.style.marginRight="500px"
    read3.style.marginLeft="50px"
    read3.style.marginTop="40px"
    read3.style.marginBottom="250px"
    read3.style.paddingLeft="130px"
    read3.style.paddingRight="130px"
    read3.style.display="flex"
    read3.style.justifyContent="center"
    read3.style.color="black"
    read3.style.fontSize="30px"
    read3.style.flexDirection="column"



    contener3.style.marginLeft="250px"
    contener3.style.marginRight="250px"


    

}

function colorphone(color)
{
    body3.style.backgroundColor = color 
    read2.style.background=color
    read3.style.backgroundColor= color

}

function text (text)
{
    read3.innerHTML=
    `
        ${text}
            <button id="button2" >Buy</button>
    `;
}

function photo2(src)
{
    read4.innerHTML= `<img src="${src}" alt="" width="150px" style=" border-radius: 30px;">`
    read4.style.padding="30px 90px"
    read4.style.marginLeft="200px"  
    read4.style.alignItems="center" 
    read4.style.marginRight="50px" 

    read5.style.display="flex"
    read5.style.flexDirection="column"

    read5.style.alignItems="center"
    read5.style.padding="65px 110px"
    read5.style.fontSize="30px"
    read5.style.marginRight="200px"
    


    contener5.style.display="flex"
    contener5.style.justifyContent="center"            


}

function colorphone2(color)
{
    body4.style.backgroundColor=color
    read4.style.backgroundColor=color
    read5.style.backgroundColor=color
}

function text2(text)
{
    read5.innerHTML=
    `
        ${text}
            <button id="button2" >Buy</button>
    `;
    
}