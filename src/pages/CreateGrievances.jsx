import { useState } from "react";

function CreateGrievances() {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = () => {

    const grievance = {
      title,
      description,
      category,
      department
    };

    console.log(grievance);
  };

  return (
    <>
      <h1>Submit Grievance</h1>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">
          Select Category
        </option>

        <option value="Academic">
          Academic
        </option>

        <option value="Hostel">
          Hostel
        </option>

        <option value="Library">
          Library
        </option>

      </select>

      <br /><br />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="">
          Select Department
        </option>

        <option value="CSE">
          CSE
        </option>

        <option value="AIML">
          AIML
        </option>

      </select>

      <br /><br />

      <button onClick={handleSubmit}>
        Submit Grievance
      </button>
    </>
  );
}

export default CreateGrievances;