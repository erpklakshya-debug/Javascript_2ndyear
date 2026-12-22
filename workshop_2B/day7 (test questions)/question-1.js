//Q-1:
class student{
    static count = 0;
    constructor(name, rollno, marks){
        this.name = name;
        this.rollno = rollno;
        this.marks = marks;
        student.count ++;
    }

    display(){
        console.log(this.name)
        console.log(this.rollno)
        console.log(this.marks)

        if(this.marks >= 35){
            console.log("pass")
        }
        else{
            console.log("fail")
        }
    }
}

let s1 = new student("lakshya pandey", 104, 90)
let s2 = new student("gautum", 102, 85)
let s3 = new student("priyanshi aggrawal", 117, 35)
let s4 = new student("manas mishra", 187, 23)

s1.display()
console.log("----------------")
s2.display()
console.log("----------------")

s3.display()
console.log("----------------")

s4.display()
console.log("----------------")

console.log(student.count);
