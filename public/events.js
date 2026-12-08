// PA0704: DOM events, filtering and form interaction
const search = document.querySelector('#search');
const category = document.querySelector('#category');
if (search && category) {
 const cards = [...document.querySelectorAll('.event-card')];
 function filter(){let count=0;for(const card of cards){const match=card.dataset.title.toLowerCase().includes(search.value.trim().toLowerCase()) && (!category.value || card.dataset.category===category.value);card.hidden=!match;if(match)count++;}document.querySelector('#empty').hidden=count!==0;}
 search.addEventListener('input',filter);category.addEventListener('change',filter);
 const modal=document.querySelector('#registerModal');const form=document.querySelector('#registration');let selected='';
 modal.addEventListener('show.bs.modal',event=>{selected=event.relatedTarget.dataset.event;form.reset();document.querySelector('#selectedEvent').textContent=selected;});
 form.addEventListener('submit',event=>{event.preventDefault();const notice=document.querySelector('#notice');notice.textContent='Demo registration confirmed for '+selected+'. No data was saved.';notice.hidden=false;bootstrap.Modal.getOrCreateInstance(modal).hide();form.reset();});
}
