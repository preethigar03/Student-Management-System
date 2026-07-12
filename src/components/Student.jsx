import { useEffect, useState } from "react";
import axios from "axios";

function Student() {

    const [student, setstudent] = useState([]);
    const [name, setname] = useState("");
    const [department, setdepartment] = useState("");
    const [course, setcourse] = useState("");
    const [editingId, seteditingId] = useState(null);

    useEffect(() => {
        getStudent();
    }, []);

    function getStudent() {
        axios.get("http://localhost:8080/students")
            .then((response) => {
                setstudent(response.data);
            })
            .catch((error) => {
                console.log("Data not found");
            });
    }

    function addStudent() {
        axios.post("http://localhost:8080/students", {
            name: name,
            department: department,
            course: course
        })
            .then(() => {
                getStudent();
                setname("");
                setdepartment("");
                setcourse("");
            })
            .catch((error) => {
                console.log("Add failed");
            });
    }

    function startEdit(s) {
        setname(s.name);
        setdepartment(s.department);
        setcourse(s.course);
        seteditingId(s.id);
    }

    function updateStudent() {
        axios.put("http://localhost:8080/students/" + editingId, {
            name: name,
            department: department,
            course: course
        })
            .then(() => {
                getStudent();
                setname("");
                setdepartment("");
                setcourse("");
                seteditingId(null);
            })
            .catch((error) => {
                console.log("Update failed");
            });
    }

    function deleteStudent(studentId) {
        axios.delete("http://localhost:8080/students/" + studentId)
            .then(() => {
                getStudent();
            })
            .catch((error) => {
                console.log("Delete failed");
            });
    }

    return (
        <div style={{ textAlign: "center" }}>
            <h1>CRUD OPERATION</h1>

            <br />

            <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => {
                    setname(e.target.value);
                }}
            />

            <br />

            <input
                type="text"
                placeholder="Enter your course"
                value={course}
                onChange={(e) => {
                    setcourse(e.target.value);
                }}
            />

            <br />

            <input
                type="text"
                placeholder="Enter your department"
                value={department}
                onChange={(e) => {
                    setdepartment(e.target.value);
                }}
            />

            <br /><br />

            <button onClick={addStudent}>Add Data</button>

            <button
                style={{ marginLeft: "10px" }}
                onClick={updateStudent}
            >
                Update Data
            </button>

            <br /><br />

            <table border="1" align="center" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Course</th>
                        <th>Department</th>
                        <th>Edit</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        student.map((student) => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.course}</td>
                                <td>{student.department}</td>

                                <td>
                                    <button onClick={() => startEdit(student)}>
                                        Edit
                                    </button>
                                </td>

                                <td>
                                    <button onClick={() => deleteStudent(student.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>

        </div>
    );
}

export default Student;