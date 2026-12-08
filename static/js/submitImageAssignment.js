window.onload = function () {
    let assingmentForm = document.querySelector('#starAttributesForm')
    assingmentForm.addEventListener("submit", async function (event) {
        // Prevent the submit button from submitting the data(data in the url) and have full control over what happens to the data
        event.preventDefault();
        console.log("button clicked");
        const htmlForm = document.querySelector("#starAttributesForm");
        const formData = new FormData(htmlForm);
        // console.log(htmlForm);

        //doing a get request
        const queryParams = new URLSearchParams(formData).toString();
        // The question mark at the end of the base url is to make a query
        const url = `/submitImageAssignments?${queryParams}`;

        try {
            // Fetch goes to that url that is defined in main.py
            let res = await fetch(url)
            let resJSON = await res.json()
            console.log(resJSON)
            checkAssigmentCompletion(resJSON)

        }
        catch (err) {
            console.log(err)
        }

    });

    function checkAssigmentCompletion(assignmentInfo) {
        // IF THE ASSIGNMENT IS DONE SHOW A POP UP SCREEN
        if (assignmentInfo['assignmentDone']) {
            let parent = document.querySelector('.imageAssignment')
            const inputField1 = document.querySelector('#star_colour');
            // inputField.style.animation = "shake 0.1s ease-in-out 3"

            inputField1.classList.remove("animate-shake");

            // Forces the browser to recognize the removal
            void inputField1.offsetWidth;
            const inputField2 = document.querySelector('#star_brightness');
            // inputField.style.animation = "shake 0.1s ease-in-out 3"

            inputField2.classList.remove("animate-shake");

            // Forces the browser to recognize the removal
            void inputField2.offsetWidth;
            parent.innerHTML += ` <div class="congrats_popup" style="display: block"><h2>CONGRATULATIONS</h2><p>You have successfully found the star with the missing information</p><p>Keep up the good work</p><button type="button" class="btn_continue">CONTINUE</button></div>`

            let continueBtn = document.querySelector(".btn_continue")

            continueBtn.addEventListener("click", async function () {
                const url = "/imageAssignmentsDone";

                try {
                    let res = await fetch(url);

                    console.log("Status:", res.status);

                    if (res.ok) {
                        window.location.href = "/getStarImage";
                    } else {
                        console.log("Flask route failed:", res.status);
                    }

                } catch (err) {
                    console.log("Fetch error:", err);
                }
            });
            // updateScore();
            // fetchScoreData();
        }
        else {
            if (!assignmentInfo['brightnessMatch']) {
                const inputField = document.querySelector('#star_brightness');
                // inputField.style.animation = "shake 0.1s ease-in-out 3"

                inputField.classList.remove("animate-shake");

                // Forces the browser to recognize the removal
                void inputField.offsetWidth;

                // Adds the animation again
                inputField.classList.add("animate-shake");
            }
            if (!assignmentInfo['colourMatch']) {
                const inputField = document.querySelector('#star_colour');
                // inputField.style.animation = "shake 0.1s ease-in-out 3"

                inputField.classList.remove("animate-shake");

                // Forces the browser to recognize the removal
                void inputField.offsetWidth;

                // Adds the animation again
                inputField.classList.add("animate-shake");
            }

        }
        // console.log(assignmentInfo)
    }
    async function updateScore() {
        console.log('hey')
        const url = `/updateScore`;

        try {
            // Fetch goes to that url that is defined in main.py
            let res = await fetch(url)
            let resJSON = await res.json()
            console.log(resJSON['score'])
        }
        catch (err) {
            console.log(err)
        }
    }
    // async function fetchScoreData() {
    //     console.log('hey')
    //     const url = `/fetchScoreData`;

    //     try {
    //         // Fetch goes to that url that is defined in main.py
    //         let res = await fetch(url)
    //         let resJSON = await res.json()
    //         console.log(resJSON)
    //         diaplayTopEmployees(resJSON['result'])
    //     }
    //     catch (err) {
    //         console.log(err)
    //     }
    //     // Update the score every 30 seconds
    //     setTimeout(fetchScoreData, 30000);
    // }

    // fetchScoreData();
    // function diaplayTopEmployees(employeesData) {
    //     let parent = document.querySelector(".top_employee_container");
    //     parent.innerHTML = '<h3>TOP EMPLOYEES</h3>'
    //     let max = 3;
    //     let maxScore = employeesData[0]['score']
    //     for (let i = 0; i < max; i++) {
    //         parent.innerHTML += `<p>${employeesData[i]['user_name']}</p><div class='score_bar' id=${i}></div>`
    //         let scoreBar = document.getElementById(`${i}`);
    //         scoreBar.style.width = `${(employeesData[i]['score'] / maxScore) * 90}%`
    //         let scoreBars = document.querySelectorAll('.score_bar');
    //         let tooltip = document.querySelector("#score_tooltip");

    //         scoreBars.forEach((bar, index) => {

    //             bar.addEventListener("mouseenter", () => {
    //                 tooltip.style.display = "block";
    //                 tooltip.innerHTML = `<p>${employeesData[index]['score']} completed</p>`;
    //             });

    //             bar.addEventListener("mousemove", (event) => {
    //                 tooltip.style.left = `${event.clientX + 15}px`;
    //                 tooltip.style.top = `${event.clientY + 15}px`;
    //             });

    //             bar.addEventListener("mouseleave", () => {
    //                 tooltip.style.display = "none";
    //             });
    //         })
    //     }
    // }
}