     const displayMsg = document.querySelector('#displayMessage');

    //x = findMax(1, 123, 500, 115, 44, 88); //an arguments object, Declared like this.
    //let hobbies = findMyHobby("cooking", "eating", "coding", "reading");

    window.addEventListener('load', () => {
        findMax(1, 123, 500, 115, 44, 88);
        findMyHobby("cooking", "eating", "coding", "reading") //inside are called arguments.
        callMethodplace()
    })

    function findMax(){
        let max = -Infinity;

        for(let numbers of arguments){
            if(numbers > max){
                max = numbers
            }

            console.log(max)
            
        }
    }

    function yoWriteThis(element, message){
        element.textContent = message;
        element.style.color = 'black'

    }

    //experimenting arguments object
    //...parameterName this is called rest parameter.
    function findMyHobby(...myHobbies){
        let randomized = true;

        try{
            let randomIndex = Math.floor(Math.random()* myHobbies.length)
            let hobby = myHobbies[randomIndex];

        if(randomized){
            yoWriteThis(displayMsg, `My favorite hobby is ${hobby}`)
        }
        return hobby;
        }catch(error){
            console.log('the error is at', error.message)
        }
    }

    //The call method calls a function and explicitly sets what this refers to inside that function.
    function callMethodplace (){
        const test = {
            personsInfo: function(...place){
                return `${this.fName} ${this.lName} lives at: ${place}`
            }
        }

        const personOne = {
            fName: 'Dinavel',
            lName: 'Binongo'
        }
        let result = test.personsInfo.call(personOne, "Metro Manila", "Philippines")

        console.log(result)
    }

    