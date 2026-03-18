
let all = document.querySelectorAll(".child h2")



all.forEach((ques,index)=>{
    ques.addEventListener("click",()=>{

        all.forEach((q,i)=>{
            if(q !== ques)
                q.nextElementSibling.classList.remove("show")
                 q.lastElementChild.innerHTML="+"
        })

        if(ques.lastElementChild.innerHTML=="+"){
            ques.lastElementChild.innerHTML="-"
        }
        else{
            ques.lastElementChild.innerHTML="+"
        }

        ques.nextElementSibling.classList.toggle("show") 

    })
})