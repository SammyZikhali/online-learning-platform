fetch("http://localhost:5000/courses")
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById("course-container");

        data.forEach(course => {
            container.innerHTML += `
                <div class="course-card">
                    <h3>${course.title}</h3>
                    <p>${course.description}</p>
                    <p><strong>Instructor:</strong> ${course.instructor}</p>
                    <button onclick="viewCourse(${course.id})">View Course</button>
                </div>
            `;
        });
    });

function viewCourse(id) {
    window.location.href = `course-details.html?id=${id}`;
}