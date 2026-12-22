const EventEmitter = require('events');
const LP = new EventEmitter()

LP.on('greet', (name)=>{
    console.log(`hello ${name}, how are your`)
})

LP.on('exit', (num) =>{
    console.log(`its good to talk to you, your rating score is ${num}`)
})

LP.emit(`greet`, "lakshya pandey")
LP.emit('exit', 200)