window.onload = function () {

    let starbaseBaseSignUp = document.querySelector(".starbase_signup");
    let logInBtn = document.querySelector("#logIn");
    let signUpBtn = document.querySelector("#signUp");

    logInBtn.addEventListener("click", () => {

        starbaseBaseSignUp.innerHTML =
            `<h2>LOG INTO YOUR ACCOUNT</h2>
            <form id="logInForm" action="">
                <p><label>INPUT USER NAME:</label></p>
                <p>
                    <input type="text" maxlength="20" placeholder="Ex:Luna" name="input_name" required />
                    <input id="submitLogIn" type="submit" value="SUBMIT"/>
                </p>
            </form>`;

        let logInForm = document.querySelector("#logInForm");

        logInForm.addEventListener("submit", function (event) {

            event.preventDefault();

            console.log("searched");

            let formData = new FormData(logInForm);
            const queryString = new URLSearchParams(formData).toString();

            fetch("/passToFlask?" + queryString)
                .then(response => response.json())
                .then(jsonData => {
                    console.log(jsonData);
                    displayResponse(jsonData["test-response"]);
                });
        });

    });

    signUpBtn.addEventListener("click", () => {

        starbaseBaseSignUp.innerHTML =
            `<h2>CREATE AN ACCOUNT</h2>
            <form id="signInForm" action="">
                <p><label>INPUT USER NAME:</label></p>
                <p>
                    <input type="text" maxlength="20" placeholder="Ex:Luna" name="input_name" required />
                    <input id="submitSignUp" type="submit" value="SUBMIT"/>
                </p>
            </form>`;

        console.log("SIGN UP Button clicked!");

    });

    function displayResponse(theResult) {
        console.log("went into mongo");
        starbaseBaseSignUp.innerHTML = `<p>${theResult}</p>`;
    }
};