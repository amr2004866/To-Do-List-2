const search=document.getElementById("search");
const taskinput=document.getElementById("taskInput");
const category=document.getElementById("categoryInput");
const priorityOptions = document.querySelectorAll('#priorityList li');
let selectedPriority = "";
const addBtn=document.getElementById("addBtn");
const addedtasks=document.getElementById("added-tasks");
const complete=document.getElementById("complete");
const tasks=document.getElementById("tasks");
const percentage=document.getElementById("percentage");
let taskarray=[];
const trash=document.getElementsByClassName("trash");
const def=document.getElementsByClassName("default")[0];
priorityOptions.forEach(option => {
    option.addEventListener("click", function() {
       
        priorityOptions.forEach(opt => opt.classList.remove('active-priority'));
        
        
        this.classList.add('active-priority');
        
       
        selectedPriority = this.innerText;
    });
});
let completed = 0;
 let i=0;

function addtask(){
 let content=document.createElement("div");
    let mission = {
        id:i++,
        title: taskinput.value,
        cat: category.value,
        prior: selectedPriority ,    }
   
    taskarray.push(mission);

content.innerHTML=`
    
    <div class="details"data-id="${mission.id}">
<i class="fa-regular fa-square box"></i>
<p class="title">${mission.title}</p>
<h2 class="cat ${mission.cat} ">${mission.cat}</h2>
<h2 class="prior ${mission.prior}">${mission.prior}</h2>
<i class="fa-solid fa-trash trash"></i>
<i class="fa-solid fa-pen edit pen"></i>

   </div>
   
    
    `
  
def.style.display="none";
taskinput.value = "";
    addedtasks.appendChild(content);
    updateProgress();

     };


    addedtasks.addEventListener("click",function(e){

        if(e.target.classList.contains('trash')){

          const target=e.target.closest('.details');
          const remnum=target.dataset.id;
          if (target.querySelector('.title').classList.contains('completed-text')) {
            completed--;
        }
         taskarray=taskarray.filter(t=>t.id !=remnum);
          target.remove();
          updateProgress();
        }
        else if(e.target.classList.contains('box')){
            const icon=e.target;
        icon.classList.toggle('fa-square');
            icon.classList.toggle('fa-square-check'); 
        icon.classList.toggle('checked-style');
        const title=icon.nextElementSibling;
        title.classList.toggle('completed-text');
        if (title.classList.contains('completed-text')) {
            completed++;
        } else {
            completed--;
        }
        updateProgress();
 

        }
       else if (e.target.classList.contains('pen')) {
    const target = e.target.closest('.details'); 
    const taskId = target.dataset.id; 
    const titleElement = target.querySelector('.title'); 

    const newTitle = prompt("تعديل المهمة:", titleElement.innerText);

    if (newTitle !== null && newTitle.trim() !== "") {
        
        
        const taskIndex = taskarray.findIndex(t => t.id == taskId);
        if (taskIndex !== -1) {
            taskarray[taskIndex].title = newTitle;
        }

        titleElement.innerText = newTitle;
        
    }
}




    });

    addBtn.addEventListener("click",function(){


        if(taskinput.value.trim() === "" || selectedPriority === "" || category.value === ""){
   return;
}
addtask();
    });
 function updateProgress() {
    if (complete) complete.innerText = completed;
    if (tasks) tasks.innerText = taskarray.length;

    if (taskarray.length > 0) {
        let percent = (completed / taskarray.length) * 100;
        percentage.innerText = Math.floor(percent) + "%";
    } else {
        percentage.innerText = "0%";
    }
}