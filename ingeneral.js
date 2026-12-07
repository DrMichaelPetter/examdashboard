const requestedLectureID = new URLSearchParams(location.search).getAll("id").pop()?.trim() || "IN2227";
const subject = document.getElementById("subject");
const examiner = document.getElementById("examiner");

subject.textContent = `Exam: ${requestedLectureID}`;

async function loadExamDetails() {
    try {
        const response = await fetch("./lectures.json");
        if (!response.ok) {
            throw new Error(`Could not load lectures.json (HTTP ${response.status})`);
        }

        const lectures = await response.json();
        const ids = Object.keys(lectures);
        const lectureID = ids.find(id => id === requestedLectureID) ??
            ids.find(id => id.toLowerCase() === requestedLectureID.toLowerCase());
        const lecture = lectures[lectureID];
        if (!lecture?.title) {
            examiner.textContent = "No exam details found for this module code.";
            return;
        }

        subject.textContent = `Exam: ${lecture.title} (${lectureID})`;
        examiner.textContent = lecture.examiner ? `Examiner: ${lecture.examiner}` : "";
    } catch (error) {
        examiner.textContent = location.protocol === "file:"
            ? "Open this dashboard through a web server to load the exam title."
            : "Exam details could not be loaded.";
        console.error(error);
    }
}

loadExamDetails();

// Get the modal
var modal = document.getElementById("helpmodal");
var btn = document.getElementById("helpbutton");
var span = document.getElementsByClassName("closehelp")[0];

// When the user clicks on the button, open the modal
btn.onclick = function() {
    modal.style.display = "block";
}

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
    modal.style.display = "none";
}

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
