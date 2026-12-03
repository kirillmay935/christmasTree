/*let tree = {
    type: "green",
    background: "living_room",
    garland: "blue",
    toys: []
};
let car = new Object();
car.brand = "BMW";
function User(name,age){
    this.name = name;
    this.age = age;
}
let person = {
    name: "Anna",
    age: 30,
    isAdmin: false,
    hobbies: ["sports", "photography"],
    greet(){
        console.log("Hi!");
    }
};
person.greet();
for(let key in person){
    console.log(key, person[key]);
}
for(let key of Object.keys(person)){
    console.log(key);
}*/
let toyStore = {
    list: ["redBall", "blueBall", "star"],

    getToy(index){
        return this.list[index];
    }
}
let trees = [
    {
        id: 1,
        type: "green",
        size: "big",
        description: "Классическая зеленая ёлка",
        image: "./images/greenTree.png"
    },
    {
        id: 2,
        type: "snowy",
        size: "medium",
        description: "Ёлка в снегу",
        image: "./images/snowyTree.png"
    },
    {
        id: 3,
        type: "green-small",
        size: "small",
        description: "Классическая зеленая ёлка",
        image: "./images/greenTree.png"
    }
]
let toys = [
    {
        id: 1,
        name: "Большой шар с рисунком Цветок",
        color: "red",
        count: 5,
        year: 2023,
        shape: "ball",
        favorite: true,
        image: ".images/redBall.png"
    },
    {
        id: 2,
        name: "Большой шар с рисунком Цветок",
        color: "blue",
        count: 5,
        year: 2022,
        shape: "ball",
        favorite: true,
        image: ".images/blueBall.png"
    },
    {
        id: 3,
        name: "Большой шар с рисунком Цветок",
        color: "green",
        count: 5,
        year: 2023,
        shape: "ball",
        favorite: true,
        image: ".images/greenBall.png"
    },
    {
        id: 4,
        name: "Большой шар с рисунком Цветок",
        color: "purpl",
        count: 5,
        year: 2024,
        shape: "ball",
        favorite: true,
        image: ".images/purpleBall.png"
    }
]
let garlands = [
    {
        id: 1,
        type: "white",
        length: "long",
        mode: "blink",
        image: "./images/whiteGarland.png",
    },
    {
        id: 2,
        type: "red",
        length: "long",
        mode: "blink",
        image: "./images/redGarland.png",
    },
    {
        id: 3,
        type: "white",
        length: "long",
        mode: "blink",
        image: "./images/colorfulGarland.png",
    }
]
let currentTree = {
    type: "",
    garland: "",
    toys: [],

    setTree(newType){
        this.type = newType;
    },

    setGarland(newGarland){
        this.garland = newGarland;
    },

    addToy(toyObj){
        this.toys.push(toyObj);
    },

    showInfo(){
        console.log("Ёлка:", this.type);
        console.log("Гирлянда:", this.garland);
        console.log("Игрушка:", this.toys);
    }
};
/*let snowTree = {
    type: "snow",
    toys: [],

    addToy(toy){
        this.toys.push(toy);
    }
};
let goldTree = {
    type: "gold",
    toys: [],

    addToy(toy){
        this.toys.push(toy);
    }
};*/