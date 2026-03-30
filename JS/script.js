/* Shaina Dawson
 03 / 25 / 2026
 CE07: Body Mass Calculator*/

//This is activating the click event for the button
document.querySelector("#resultsButton").addEventListener("click", function (e) {

    //This is validating the three number inputs

    if (
        document.querySelector("#heightInFeet").reportValidity() &&
        document.querySelector("#inchesOnFeet").reportValidity() &&
        document.querySelector("#weight").reportValidity()
    ) {

        //This is storing the values in a variable and doing math calculations
        let feet = parseFloat(document.querySelector("#heightInFeet").value);
        let inches = parseFloat(document.querySelector("#inchesOnFeet").value);
        let totalHeight = (feet * 12) + inches;

        //This is creating the calculations for the BMI
        let totalWeight = parseFloat(document.querySelector("#weight").value);

        let totalBMI = ((totalWeight / (totalHeight * totalHeight)) * 703).toFixed(1);


        //This is the conditional if statements for each weight range and BMI number
        if (totalBMI > 0 && totalBMI < 18.5) {
            document.querySelector("#resultsH1").innerHTML =
                `Your BMI is ${totalBMI} indicating that you are in an under weight range for an adult of your height.`;

            document.querySelector("#picture").style.visibility = "visible";
        }
        else if (totalBMI >= 18.5 && totalBMI < 24.9) {
            document.querySelector("#resultsH1").innerHTML =
                `Your BMI is ${totalBMI} indicating that you are in a healthy weight range for an adult of your height.`;

            document.querySelector("#picture").style.visibility = "visible";
            document.querySelector("#picture").src = "IMG/healthyWeight.jpg";
        }
        else if (totalBMI >= 24.9 && totalBMI < 29.9) {
            document.querySelector("#resultsH1").innerHTML =
                `Your BMI is ${totalBMI} indicating that you are in an over weight range for an adult of your height.`;

            document.querySelector("#picture").style.visibility = "visible";
            document.querySelector("#picture").src = "IMG/overWeight.jpg";
        }
        else if (totalBMI >= 29.9 && totalBMI < 35) {
            document.querySelector("#resultsH1").innerHTML =
                `Your BMI is ${totalBMI} indicating that you are in an obese range for an adult of your height.`;

            document.querySelector("#picture").style.visibility = "visible";
            document.querySelector("#picture").src = "IMG/obeseWeight.jpg";
        }
        else if (totalBMI >= 35) {
            document.querySelector("#resultsH1").innerHTML =
                `Your BMI is ${totalBMI} indicating that you are in an extreme obese range for an adult of your height.`;

            document.querySelector("#picture").style.visibility = "visible";
            document.querySelector("#picture").src = "IMG/extremeobeseWeight.jpg";
        }
        else { alert("Please enter valid number for weight and height!") }


    }
    //event closing
});

