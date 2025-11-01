let boxes=document.querySelectorAll(".box");
let resetbutton=document.querySelector("#reset-button");
let msg=document.querySelector("#msg");
let newbtn=document.querySelector("#new-btn")
let msgcont=document.querySelector(".msg-container")
let turnO=true;



const winpattern= [
    [0, 1, 2],
    [3, 4 ,5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO===true){
            box.innerText="O";
        
            turnO=false;
        }
        else{box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    })
})
const reset=()=>{
    turnO=true;
    enableboxes();
     msgcont.classList.add("hide");
    
   
    msg.innerText="";
    
}
const disableboxes=()=>{
    for(let box of boxes){
     box.disabled=true;
    }
}
const enableboxes=()=>{
    for(let box of boxes){
     box.disabled=false;
     box.innerText="";
    }
}
const showwinner=(winner)=>{
    msg.innerText="congratulation winner is "+winner;
    msgcont.classList.remove("hide");
    disableboxes();
}
const checkwinner =()=>{
    for(let pattern of winpattern){
        // console.log(pattern[0],pattern[1],pattern[2])
        // console.log(
        //     boxes[pattern[0]],
        //     boxes[pattern[1]],
        //     boxes[pattern[2]]
        // );
        let posi1=boxes[pattern[0]].innerText;
        let posi2=boxes[pattern[1]].innerText;
        let posi3=boxes[pattern[2]].innerText;
        if(posi1!=""&& posi2!=""&&posi3!=""){
            if(posi1===posi2&&posi2===posi3){
                console.log("winner",posi3);
                
                showwinner(posi1);

            }
        }}}
resetbutton.addEventListener("click",reset);
newbtn.addEventListener("click",reset);   
 
