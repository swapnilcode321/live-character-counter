let user_input=document.querySelector('#name')
let text_length=document.querySelector('#text_length')


user_input.addEventListener('input',()=>{
    text_length.innerHTML='length :- ' +user_input.value.length

})
