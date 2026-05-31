const reset=document.querySelector(".reset")
const res=document.querySelector(".res")
const boxes=document.querySelectorAll(".box")

let chance='X'
let c=0
let winning=false

const win=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]

boxes.forEach((box)=>{
    box.addEventListener('click',function(){
        if (chance==='X'){
            box.innerText='X'
            chance='O'
        }else{
            box.innerText='O'
            chance='X'
        }
        res.innerText=`${chance} Turn`
        box.disabled=true
        c++
        

        for (const i of win) {
        
            if (boxes[i[0]].innerText===boxes[i[1]].innerText && 
                boxes[i[1]].innerText===boxes[i[2]].innerText && 
                boxes[i[1]].innerText!==''){

                res.style.color="rgb(240, 76, 17)"
                res.style.fontSize="xx-large";
                console.log(i);
                winning=true

                boxes.forEach((b)=>b.disabled=true);

                if (chance=='O'){
                    res.innerText='X WINNER !'
                    chance='X'
                }else{
                    res.innerText='O WINNER !'
                    chance='O'
                }
                break;
            }
    }

        if (!winning && c==9){
            res.innerText='DRAW !!!'
            res.style.color="rgb(240, 76, 17)"
            res.style.fontSize="xx-large";
        }
    })
})


reset.addEventListener('click',function(){
    res.style.cssText = ""; 
    c=0
    winning=false
    res.innerText=`${chance} Turn`
    boxes.forEach((b)=>{
        b.innerText=''
        b.disabled=false
    })
})




