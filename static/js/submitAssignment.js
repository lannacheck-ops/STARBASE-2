window.onload = function () {
    let assingmentForm = document.querySelector('#starNameForm')
    assingmentForm.addEventListener("submit", async function (event) {
        // Prevent the submit button from submitting the data(data in the url) and have full control over what happens to the data
        event.preventDefault();
        console.log("button clicked");
        const htmlForm = document.querySelector("#starNameForm");
        const formData = new FormData(htmlForm);
        // console.log(htmlForm);

        //doing a get request
        const queryParams = new URLSearchParams(formData).toString();
        // The question mark at the end of the base url is to make a query
        const url = `/submitAssignments?${queryParams}`;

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
            let parent = document.querySelector('.star-page')
            const inputField = document.querySelector('#inputStarText');
            // inputField.style.animation = "shake 0.1s ease-in-out 3"

            inputField.classList.remove("animate-shake");

            // Forces the browser to recognize the removal
            void inputField.offsetWidth;
            parent.innerHTML += ` <div class="congrats_popup" style="display: block">
    <h2>CONGRATULATIONS</h2>
    <p>You have successfully found the star with the missing information</p>
    <p>Keep up the good work</p>
    <button type="button" class="btn cancel" onclick="continueGame()">
      CONTINUE
    </button>
  </div>`
        }
        else {
            const inputField = document.querySelector('#inputStarText');
            // inputField.style.animation = "shake 0.1s ease-in-out 3"

            inputField.classList.remove("animate-shake");

            // Forces the browser to recognize the removal
            void inputField.offsetWidth;

            // Adds the animation again
            inputField.classList.add("animate-shake");
        }
        // console.log(assignmentInfo)
    }
    function continueGame() {
        fetch("/assignmentsDone", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                buttonClicked: true,
            }),
        }).then((response) => {
            if (response.ok) {
                // document.querySelector(".congrats_popup").style.display = "none";
                window.location.href = "/assignments";
            }
        });
    }

}