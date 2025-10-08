
//declare first all the elements you will put a logic into.
const firstName = document.querySelector('#firstName');
const lastName = document.querySelector('#lastName');
const DoB = document.querySelector('#DoB');
const emailAdd = document.querySelector('#emailAdd');
const password = document.querySelector('#password');
const phoneNumber = document.querySelector('#phoneNumber');
const errorAlert = document.querySelector('#errorAlert');
const signUpButton = document.querySelector('#signUp');

const saveCredentials = JSON.parse(localStorage.getItem('credentials')) || [];


const credentials = saveCredentials;

//signUpbutton clickevent 'when click' onlick, () => this is called a callback function
signUpButton.addEventListener('click', () =>{
    
    function checkValue(){
        try{
            let isValid = true;

        const inputs = [firstName, lastName, DoB, emailAdd, password, phoneNumber]
        for(let userInfo of inputs){
            if(userInfo.value.trim() === ''){
                userInfo.style.border = '2px solid red'

                errorAlert.innerHTML = 'Please input all fields';
                errorAlert.style.color = 'red';

                 isValid = false;
            }else {
                userInfo.style.border = '1px solid gray'
                errorAlert.innerHTML = '';

                //this is how you open another html file.
                window.location.href = 'landingPage.html';
            }
        }

        //if true then it will push to the array credentials
        if(isValid){
            function userCredentials(firstName, lastName, DoB, emailAdd, password, phoneNumber){
                const returnUserCredentials = {
                    firstName,
                    lastName,
                    DoB,
                    emailAdd,
                    password,
                    phoneNumber
                }

                credentials.push(returnUserCredentials)

                localStorage.setItem('credentials', JSON.stringify(credentials));
            }

            //pass the value of inputs, by the method userCredentials
            userCredentials(
                firstName.value,
                lastName.value,
                DoB.value,
                emailAdd.value,
                password.value,
                phoneNumber.value
            )

            for(let userInfo of inputs){
                userInfo.value = '';
            }
        }
        }catch(error){
            console.log('your error is at ', error.message)
        }
    }
    //always call the method if it has a method in order to run the logic/program
    checkValue();
    console.log(credentials);
})



