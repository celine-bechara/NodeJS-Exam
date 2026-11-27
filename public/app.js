const workshops=document.getElementById('workshops');
const form=document.getElementById('bookingForm');
const message=document.getElementById('message');
const details=document.getElementById('details');
const studentName=document.getElementById('studentName');
const button=form.querySelector('button');
let version=0;
function showMessage(text,success){message.textContent=text;message.style.color=success?'green':'red';}
async function loadWorkshops(){
    try {
        const response=await fetch('/api/workshops');
        const data=await response.json();
        if(!response.ok) throw new Error(data.error);
        data.forEach(w=>{const option=document.createElement('option');option.value=w.id;option.textContent=w.title;workshops.appendChild(option);});
    } catch(error){showMessage(error.message,false);}
}
async function loadDetails(id){
    const request=++version;
    details.hidden=true;
    if(!id)return;
    try {
        const response=await fetch(`/api/workshops/${id}`);
        const data=await response.json();
        if(request!==version)return;
        if(!response.ok)throw new Error(data.error);
        for(const field of ['title','room','capacity','available'])document.getElementById(field).textContent=data[field];
        details.hidden=false;
    } catch(error){if(request===version)showMessage(error.message,false);}
}
workshops.addEventListener('change',()=>{message.textContent='';loadDetails(workshops.value);});
form.addEventListener('submit',async event=>{
    event.preventDefault();
    const id=workshops.value;
    if(!id)return showMessage('Please select a workshop',false);
    ++version;
    button.disabled=true;workshops.disabled=true;
    try {
        const response=await fetch(`/api/workshops/${id}/bookings`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:studentName.value})});
        const data=await response.json();
        if(response.ok){showMessage(`Booking successful! Reference: ${data.reference}`,true);studentName.value='';if(details.hidden)await loadDetails(id);else document.getElementById('available').textContent=data.available;}
        else {showMessage(data.error,false);await loadDetails(id);}
    } catch(error){showMessage('Unable to complete booking',false);}
    finally{button.disabled=false;workshops.disabled=false;}
});
loadWorkshops();
