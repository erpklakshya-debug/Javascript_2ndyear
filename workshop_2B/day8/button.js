const EventEmitter = require('events');
class button extends EventEmitter{
    click(){
        this.emit("click");
    }
}
button.on("click",()=>{
    console.log("button clicked");
});
button.click();