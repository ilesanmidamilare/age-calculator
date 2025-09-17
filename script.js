const inputs = document.querySelectorAll('input');
const form = document.querySelector("form");
const outputs = document.querySelectorAll(".output h1 span");


const ageDetails = {};

const validateAssets = {
    day: [
        "Day field is required",
        "Day must be numeric and contain 2 character",
        /^[0-9]{2}$/,
        30,
        "Enter a valid day"
    ],

    month: [
        "Month field is required",
        "Month must be numeric and contain 2 character",
        /^[0-9]{2}$/,
        12,
        "Enter a valid Month"
    ],

    year: [
        "Year field is required",
        "Year must be numeric and contain 4 character",
        /^[0-9]{4}$/,
        new Date().getFullYear(),
        "Enter a valid Year"
    ]
}

// update UI
const updateAgeUI = (birthYears, birthMonths, birthDays) => {
    outputs.forEach((output) => {
            const birthValue = {birthYears, birthMonths, birthDays};
            let animatedNumber = 0
    
            const timer = setInterval(() => {
            const elementInputValue = output.attributes.class.value
            
            if( birthValue[elementInputValue] > animatedNumber ){ animatedNumber++}
            else { clearInterval(timer) }

            output.textContent = `${animatedNumber}`;
        }, 20)
    })
}

// Age alculator Function
const ageCalculator = (ageDetails) => {
let inputDateOfBirth  = Object.values(ageDetails);

    const today = new Date();
    const dateOfBirth = new Date(
        parseInt(inputDateOfBirth[2]),
        parseInt(inputDateOfBirth[1]) - 1,
        parseInt(inputDateOfBirth[0])
    );

    const differenceInMilliseconds = today.getTime() - dateOfBirth.getTime();
    const differenceInMonths = differenceInMilliseconds / 1000 / 60 / 60 /24 / 30.4;

    const currentDate = today.getDate();
    const birthDate = dateOfBirth.getDate();

    const birthYears = Math.floor(differenceInMonths / 12);
    const birthMonths = Math.floor(differenceInMonths % 12);
    let birthDays = undefined;

    if (birthDate > currentDate) { birthDays = (30 - birthDate) + currentDate;}
    else if(currentDate > birthDate){ birthDays = currentDate - birthDate}
    else { birthDays = 0}

    updateAgeUI(birthDays, birthMonths, birthYears);  
}

// Error function
const setError = (displayError, errorMessage) => {
    displayError.innerText = errorMessage;
    displayError.parentElement.children[1].className = "invalid";
    displayError.parentElement.children[0].style.setProperty('color', "hsl(0, 100%, 67%)")
    displayError.style.display = 'block';
}

// success function
const setSuccess = (displayError, inputElement) => {
    displayError.parentElement.children[1].className = "valid";
    displayError.parentElement.children[0].style.setProperty('color', "hsl(0, 1%, 44%)");
    displayError.style.display= 'none';

    ageDetails[inputElement.attributes.name.value] = inputElement.value;  
}

// validate inputs
const validateInput = (inputElement) => {
    const inputValue = inputElement.attributes.name.value;
    const displayError = inputElement.parentElement.lastElementChild;
    const regex = validateAssets[inputValue][2];
    const errorMessage = validateAssets[inputValue][1];
    const errorMessage2 = validateAssets[inputValue][4];

    console.log(typeof Number(inputElement.value))


    if (regex.test(inputElement.value) && Number(inputElement.value) <= validateAssets[inputValue][3]){
        setSuccess(displayError, inputElement)
    }

    else if ( Number(inputElement.value) > validateAssets[inputValue][3]){
        setError(displayError, errorMessage2)
    }

    else {
        setError(displayError, errorMessage);
    }
}

// Passing input values to validate function
inputs.forEach(input => {
    input.addEventListener("input", () => {
        validateInput(input)
    })
})

// submit form
form.addEventListener("submit", (e) => {
    e.preventDefault();
   
    const validInputs = [];
    const invalidInputs = [];
    const emptyInputs = [];

    inputs.forEach(input => {
        if(input.classList.contains('valid')){
            validInputs.push("valid");
        } if(input.value === "") {
            emptyInputs.push(input);
        } else {
            invalidInputs.push(input);
        }
    })

    if(validInputs.length === inputs.length){
        
        ageCalculator(ageDetails)

        inputs.forEach(input => input.classList.remove("valid"));

        form.reset();

    } if(emptyInputs) {
        emptyInputs.forEach(emptyInput => {
            const message = validateAssets[emptyInput.attributes.name.value][0];
            const element = emptyInput.parentElement.lastElementChild;
            setError(element, message);
        })
    } else if(validInputs.length === inputs.length || emptyInputs) {
        invalidInputs.forEach(invalidInput => {
            const message = validateAssets[invalidInput.attributes.name.value][0];
            const element = invalidInput.parentElement.lastElementChild;
            setError(element, message);
        })
    }
})