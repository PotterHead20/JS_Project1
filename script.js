const body=document.body;
body.addEventListener("click",function(event){
    if(event.target.className==="button"){
        body.style.backgroundColor=event.target.id;
    }
});
