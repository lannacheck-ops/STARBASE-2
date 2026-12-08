window.onload = function () {

    let starbaseBaseSignUp = document.querySelector(".starbase_signup");
    let logInBtn = document.querySelector("#logIn");
    let signUpBtn = document.querySelector("#signUp");

    // logInBtn.addEventListener("click", () => {

    //     starbaseBaseSignUp.innerHTML =
    //         `<h2>LOG INTO YOUR ACCOUNT</h2>
    //         <form id="logInForm" action="">
    //             <p><label>INPUT USER NAME:</label></p>
    //             <p>
    //                 <input type="text" maxlength="20" placeholder="Ex:Luna" name="input_name" required />
    //                 <input id="submitLogIn" type="submit" value="SUBMIT"/>
    //             </p>
    //         </form>`;

    //     let logInForm = document.querySelector("#logInForm");

    //     logInForm.addEventListener("submit", function (event) {

    //         event.preventDefault();

    //         console.log("searched");

    //         let formData = new FormData(logInForm);
    //         const queryString = new URLSearchParams(formData).toString();

    //         fetch("/passToFlask?" + queryString)
    //             .then(response => response.json())
    //             .then(jsonData => {
    //                 console.log(jsonData);
    //                 displayResponse(jsonData["test-response"]);
    //             });
    //     });

    // });

    starbaseBaseSignUp.addEventListener("click", (event) => {

        if (event.target.id === "signUp") {

            console.log("SIGN UP BUTTON CLICKED!");

            starbaseBaseSignUp.innerHTML = `
            <h2>CREATE AN ACCOUNT</h2>
            <form id="signInForm">
                <p><label>INPUT USER NAME:</label></p>
                <p>
                    <input type="text" maxlength="20" placeholder="Ex:Luna" name="input_name" required />
                    <input type="submit" value="SUBMIT"/>
                </p>
            </form>
        `;
            let signInForm = document.querySelector("#signInForm")
            signInForm.addEventListener("submit", async function (event) {
                event.preventDefault();

                console.log("post form clicked")
                let form = document.querySelector("#signInForm");
                let data = new FormData(form);
                try {
                    let res = await fetch("/postUserAccount",
                        {
                            method: 'POST',
                            body: data
                        }
                    );
                    let resJSON = await res.json();
                    displayResponse(resJSON['response'])
                    console.log(resJSON);
                } catch (err) {
                    console.log(err);
                }
            })
        }
        if (event.target.id === "logIn") {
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
        }
    });


    function displayResponse(theResult) {
        if (theResult == 'NO USER FOUND' || theResult == 'USER ALREADY EXISTS') {
            starbaseBaseSignUp.innerHTML = `<h2>${theResult}</h2> <p>
            <div class="button_container">
            <button type="button" id="logIn">LOG IN</button>
    <button type="button" id="signUp">ADD USER</button>
                </div></p>`
        }
        else {
            starbaseBaseSignUp.innerHTML = `<h3>WELCOME ${theResult}</h3> `;
        }
    }
};