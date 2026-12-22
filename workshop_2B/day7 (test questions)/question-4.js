class product{
    constructor(product_ID, product_name, price){
        this.product_ID = product_ID;
        this.product_name = product_name;
        this.price = price;
    }

    getDiscountprice(discount){
        return this.price - (this.price * discount / 100)
    }

    display(){
        console.log("PRODUCT ID:- ", this.product_ID);
        console.log("PRODUCT NAME:- ", this.product_name);
        console.log("PRODUCT PRICE:- ", this.price);
    }

    static compareProducts(p1, p2){
        if(p1.price > p2.price){
            console.log("higher priced product:- ", p1.product_name);
        } else if (p2.price > p1.price){
            console.log("higher product:- ", p2.product_name);
        } else {
            console.log("Both product have the same price");
        }
    }
}

class Electronics extends product{
    constructor(product_ID, product_name, price, warranty){
        super(product_ID, product_name, price);
        this.warranty = warranty;
    }


display(){
    console.log("PRODUCT ID:- ", this.product_ID);
    console.log("PRODUCT NAME:- ", this.product_name);
    console.log("PRICE:- ", this.price);
    console.log("WARRANTY:- ", this.warranty);
    }
}

let p1 = new product(1346752, "Smarts Watch", 2000);
let p2 = new product(3278431, "shoes", 3200);

let e1 = new Electronics(3789962, "smart phone", 50000, 4);

console.log("discounted price:- ", p1.getDiscountprice(25));
product.compareProducts(p1, p2);

console.log("\nitems---")
p1.display()
p2.display()
console.log("\n----ELECTRONIC DETAILS:----");
e1.display();