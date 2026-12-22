const EventEmitter = require('events');
const ud = new EventEmitter()

ud.on('greet', (name)=>{
    console.log(`hello there 2HB ${name}`)
})
ud.on('exit', (num)=>{
    console.log(`thanku, visit again ${num}`)
})
ud.emit(`greet`, "lakshya pandey")
ud.emit('exit', 100)