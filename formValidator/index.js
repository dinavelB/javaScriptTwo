
            //declare first all the elements you will put a logic into.
            const firstName = document.querySelector('#firstName');
            const lastName = document.querySelector('#lastName');
            const DoB = document.querySelector('#DoB');
            const emailAdd = document.querySelector('#emailAdd');
            const passValue = document.querySelector('#password');
            const phoneNumber = document.querySelector('#phoneNumber');
            const errorAlert = document.querySelector('#errorAlert');
            const signUpButton = document.querySelector('#signUp');
            const strenghtPass = document.querySelector('#passwordStrength');
            const confirmPassword = document.querySelector("#confirmPass");
            
            const saveCredentials = JSON.parse(localStorage.getItem('credentials')) || [];


            const credentials = saveCredentials;

             //helper method for display
                function errorDisplay(input, message){
                    input.style.border = '2px solid red';
                    errorAlert.textContent = message;
                    errorAlert.style.color = 'red'
                }

                function passConfirmation(thePass){
                     let reconfirmPass = confirmPassword.value;

                     if(thePass.length === 0 || reconfirmPass.length === 0){
                       errorDisplay(confirmPassword, 'Please fill both field')
                       return false;
                    }
                    if (thePass !== reconfirmPass){
                        errorDisplay(confirmPassword, 'Password do not match')
                        return false;
                    } else {
                       confirmPassword.style.border = ''
                       confirmPassword.style.color = ''
                        passValue.style.border = ''
                        passValue.style.color = ''

                        return true;
                    }
                }
                //passValue strength
                function strengthCheckerpassValue(passwordText){
                    let passValueStrengthIndicator = strenghtPass;
                    let strength = 0;

                    let passIndicator;

                    if (passwordText.length >= 8) strength++;
                    if (/[A-Z]/.test(passwordText)) strength++;
                    if (/[0-9]/.test(passwordText)) strength++;
                    if (/[@$!%*?&]/.test(passwordText)) strength++


                    switch(strength){
                        case 0:
                            case 1: 
                            passValueStrengthIndicator.textContent = 'weak password'
                            passValueStrengthIndicator.style.color = 'red'
                             passValue.style.border = '1px solid red'

                             passIndicator = false;
                             break;
                            case 2:
                            case 3:
                            passValueStrengthIndicator.textContent = 'medium password'
                            passValueStrengthIndicator.style.color = 'orange'
                            passValue.style.border = '1px solid orange'

                            passIndicator = false
                            break;
                            case 4:
                            passValueStrengthIndicator.textContent = 'strong password'
                            passValueStrengthIndicator.style.color = 'green'
                            passValue.style.border = '1px solid green'

                            passIndicator = true;
                            break;
                    }

                    if(indicator){
                    passValue.style.border = ''
                    passValueStrengthIndicator.style.color = ''
                    passValueStrengthIndicator.textContent = ''
                    }
                    
                    if(passwordText.length === 0){
                    passValue.style.border = ''
                    passValueStrengthIndicator.style.color = ''
                    passValueStrengthIndicator.textContent = ''
                    }

                }
                passValue.addEventListener('input', () => strengthCheckerpassValue(passValue.value))

             function checkValue(){
                    try{
                        let isValid = true;

                    const inputs = [firstName, lastName, DoB, emailAdd, passValue, phoneNumber]
                    for(let userInfo of inputs){
                        if(userInfo.value.trim() === ''){
                            userInfo.style.border = '2px solid red'

                            errorAlert.innerHTML = 'Please input all fields';
                            errorAlert.style.color = 'red';

                            isValid = false;
                        }else {
                            userInfo.style.border = '1px solid gray'
                            errorAlert.innerHTML = '';
                        }
                    }
                    //any character that is notspace and not@ since ^negates and the start of negation is the \ and so on
                        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if(!emailPattern.test(emailAdd.value)){

                            errorDisplay(emailAdd, 'please enter a valid email address')
                        
                            isValid = false
                        }

                        const phoneNumFormat = /^[0-9]{11}$/;
                        if(!phoneNumFormat.test(phoneNumber.value)){

                            errorDisplay(phoneNumber, 'please enter a valid phone number')
                            isValid = false

                        }
                        const userPass = passValue;
                        if(userPass.value.length < 8){

                           errorDisplay(userPass, 'please enter a valid passValue')
                            isValid = false
                        }

                        const isDuplicate = credentials.some((user) => 
                            user.emailAdd === emailAdd.value
                        );

                        if(isDuplicate){

                          errorDisplay(emailAdd, 'email address is already exists!')
                            isValid = false
                        }

                    //if true then it will push to the array credentials
                    if(isValid){

                        //pass the value of inputs, by the method userCredentials
                       
                        userCredentials(
                            firstName.value,
                            lastName.value,
                            DoB.value,
                            emailAdd.value,
                            passValue.value,
                            phoneNumber.value
                        )
                

                        for(let userInfo of inputs){
                            userInfo.value = '';
                        }
                            //this is how you open another html file.
                            window.location.href = 'landingPage.html';
                    }
                    }catch(error){
                        console.log('your error is at ', error.message)
                    }
                    console.log(credentials);
                }

             function userCredentials(firstName, lastName, DoB, emailAdd, passValue, phoneNumber){
                            const returnUserCredentials = {
                                //direct asssignment, no need to use the userCredentials method in order to pass. refer to comment below.
                                firstName,
                                lastName,
                                DoB,
                                emailAdd,
                                passValue,
                                phoneNumber
                            }

                            credentials.push(returnUserCredentials)

                            localStorage.setItem('credentials', JSON.stringify(credentials));
                        }

            //signUpbutton clickevent 'when click' onlick, () => this is called a callback function
            signUpButton.addEventListener('click', () =>{
                let password = passConfirmation(passValue.value)
                if (password){
                    checkValue()
                }
            })


        