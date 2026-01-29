// Hello Callback
type MessageCallback = (message: string) => void;

const helloCallback = (callback: MessageCallback): void => {
    callback("Hello from callback!");
};

// helloCallback((message) => console.log(message));


// Delayed Greeting
const sayHelloLater = (callback: MessageCallback): void => {
    setTimeout(() => {
        callback("Hi, I am late!")
    }, 2000);
};

// sayHelloLater((message) => console.log(message));


// Math Callback
type NumberCallback = (result: number) => void;

const addNumbers = (a: number, b: number, callback: NumberCallback): void => {
    callback(a + b);
};

// addNumbers(5, 7, (result) => console.log(result));


// Uppercase Callback
const makeUppercase = (text: string, callback: MessageCallback): void => {
    callback(text.toUpperCase());
};

// makeUppercase("hello", (result) => console.log(result));


// Pizza Order
const orderPizza = (callback: MessageCallback): void => {
    console.log("Ordering pizza...");
    setTimeout(() => callback("Your pizza is ready!"), 3000);
};

// orderPizza((message) => console.log(message));


// Multiple Messages
const sendMultipleMessages = (callback: MessageCallback): void => {
    callback("First");
    callback("Second");
    callback("Third");
};

// sendMultipleMessages((message) => console.log(message))


// Download Simulation
const downloadData = (url: string, callback: MessageCallback): void => {
    setTimeout(() => {
        callback(`Downloaded data from ${url}`);
    }, 2000);
};

// downloadData("https://sundsgarden.se/", (message) => console.log(message))