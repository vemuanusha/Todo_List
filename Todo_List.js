let input=document.getElementById("input");
let sbt=document.getElementById("sbt");
let ul=document.getElementById("ul");
let task=[];
sbt.addEventListener("click",() =>{
  let text=input.value;
  task.push(text);
  if(!text){
    alert("Please enter a task!");
      return;
    }
  let li=document.createElement("li");
  li.textContent=text;
  li.classList.add("li");
  ul.appendChild(li);
  let del=document.createElement("button");
  del.textContent="X";
  del.classList.add("delbtn");
  del.addEventListener("click",()=>{
    li.remove();
  });
  li.appendChild(del);
  ul.appendChild(li);
   input.value="";
});