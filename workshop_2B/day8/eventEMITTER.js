const EventEmitter = require("events");
const { Utf8Stream } = require("fs");

const ud = new EventEmitter();

ud.on("greet", (name) => {
    console.log(`Hello there 2B ${name}`);
});

ud.on("exit", (code) => {
    console.log(`Exiting with code ${code}`);
});

ud.emit("greet", "utkarash");
ud.emit("exit", 0);