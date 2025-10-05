const socket = new WebSocket('ws://localhost:8080');
let dynamic_container= document.querySelector('#dynamic-content')
let condition= false;
socket.addEventListener('open', (event) => {
    console.log('Connected to WebSocket server');
});
socket.addEventListener('message', (msg)=>{
    let message= msg.data
    let response= `<div class="message2"><img class="chatGPT" src="public/icon.png">
    ${message}</div>`
    dynamic_container.innerHTML+=response
})
let new_chat= document.querySelector('#new')
new_chat.addEventListener('click', ()=>{
    dynamic_container.innerHTML=''
    dynamic_container.innerHTML+=`
    <div class="title">
        ChatGPT
    </div>
    <div class="options">
        <div class="examples">
            <div class="text">
                <svg class="svg2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-brightness-high" viewBox="0 0 16 16">
                    <path d="M8 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0 1a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z"/>
                  </svg>
                
                Examples
            </div>
            <div class="card">
                <div onclick="printText('Explain quantum computing in simple terms')" class="option e">"Explain quantum computing in simple terms" →</div>
                <div onclick="printText('Got any creative ideas for a 10 year old’s birthday?')" class="option e">"Got any creative ideas for a 10 year old’s birthday?" →</div>
                <div onclick="printText('How do I make an HTTP request in Javascript?')" class="option e">"How do I make an HTTP request in Javascript?" →</div>
            </div>
        </div>
        <div class="capablities">
            <div class="text">
                <svg class="svg2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-lightning-charge" viewBox="0 0 16 16">
                    <path d="M11.251.068a.5.5 0 0 1 .227.58L9.677 6.5H13a.5.5 0 0 1 .364.843l-8 8.5a.5.5 0 0 1-.842-.49L6.323 9.5H3a.5.5 0 0 1-.364-.843l8-8.5a.5.5 0 0 1 .615-.09zM4.157 8.5H7a.5.5 0 0 1 .478.647L6.11 13.59l5.732-6.09H9a.5.5 0 0 1-.478-.647L9.89 2.41 4.157 8.5z"/>
                  </svg>
                Capablities                            
            </div>
            <div class="card c">
                <div class="option">Remembers what user said earlier in the conversation</div>
                <div class="option">Allows user to provide follow-up corrections</div>
                <div class="option">Trained to decline inappropriate requests</div>
            </div>
        </div>
        <div class="limitations">
            <div class="text">
                <svg class="svg2" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-exclamation-triangle" viewBox="0 0 16 16">
                    <path d="M7.938 2.016A.13.13 0 0 1 8.002 2a.13.13 0 0 1 .063.016.146.146 0 0 1 .054.057l6.857 11.667c.036.06.035.124.002.183a.163.163 0 0 1-.054.06.116.116 0 0 1-.066.017H1.146a.115.115 0 0 1-.066-.017.163.163 0 0 1-.054-.06.176.176 0 0 1 .002-.183L7.884 2.073a.147.147 0 0 1 .054-.057zm1.044-.45a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566z"/>
                    <path d="M7.002 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 5.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995z"/>
                  </svg>
                Limitations
            </div>
            <div class="card l">
                <div class="option">May occasionally generate incorrect information</div>
                <div class="option">May occasionally produce harmful instructions or biased content</div>
                <div class="option">Limited knowledge of world and events after 2021
                </div>
            </div>

        </div>
    </div>
`
condition=false
})
let input= document.querySelector('input')
let form= document.querySelector('form')
form.addEventListener('submit', (e)=>{
    e.preventDefault()
    socket.send(input.value)
    if(condition==false){
        dynamic_container.innerHTML=''
    }
    let msg= `
    <div class="message"><svg class="user" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person-circle" viewBox="0 0 16 16">
    <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/>
    <path fill-rule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z"/>
  </svg>${input.value}</div>
  
    `
    dynamic_container.innerHTML+=msg
    input.value=''
    condition= true
})

function printText(str){
    input.value=str
}

