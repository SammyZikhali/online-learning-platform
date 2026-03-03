const params = new URLSearchParams(window.location.search);
const courseId = parseInt(params.get("id"));

const course = courses.find(c => c.id === courseId);

const container = document.getElementById("course-details");

if (course) {
    let lessonsHTML = "";

    course.lessons.forEach(lesson => {
        lessonsHTML += `<li>${lesson.title}</li>`;
    });

    container.innerHTML = `
        <h2>${course.title}</h2>
        <p>${course.description}</p>
        <p><strong>Instructor:</strong> ${course.instructor}</p>
        <h3>Lessons</h3>
        <ul>${lessonsHTML}</ul>
        <button onclick="startCourse()">Start Course</button>
    `;
} else {
    container.innerHTML = "<p>Course not found.</p>";
}

function startCourse() {
    alert("Course started!");
}