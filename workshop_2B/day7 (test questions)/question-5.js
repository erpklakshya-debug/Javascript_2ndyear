class Vehicle {
    constructor(vehicleNo, driverName, distance) {
        this.vehicleNo = vehicleNo;
        this.driverName = driverName;
        this.distance = distance;
    }

    calculateFare() {
        return 0;
    }

    static displayPlatform() {
        console.log("Booking Platform: Uber");
    }
}

class Car extends Vehicle {
    constructor(vehicleNo, driverName, distance) {
        super(vehicleNo, driverName, distance);
    }

    calculateFare() {
        return this.distance * 15;
    }
}

class Bike extends Vehicle {
    constructor(vehicleNo, driverName, distance) {
        super(vehicleNo, driverName, distance);
    }

    calculateFare() {
        return this.distance * 8;
    }
}

Vehicle.displayPlatform();

let car = new Car("C101", "Lakshya", 20);
console.log("Car Fare: Rs.", car.calculateFare());

let bike = new Bike("B202", "Rahul", 15);
console.log("Bike Fare: Rs.", bike.calculateFare());