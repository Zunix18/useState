import { useState } from "react";

function UserForm() {
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    groupCode: "",
    email: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  return (
    <div>
      <h2>Форма користувача</h2>

      <form>
        <div>
          <label>Ім'я:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Прізвище:</label>
          <input
            type="text"
            name="surname"
            value={formData.surname}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Код групи:</label>
          <input
            type="text"
            name="groupCode"
            value={formData.groupCode}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
      </form>

      <h3>Введені дані:</h3>
      <ul>
        <li>Ім'я: {formData.name}</li>
        <li>Прізвище: {formData.surname}</li>
        <li>Код групи: {formData.groupCode}</li>
        <li>Email: {formData.email}</li>
      </ul>
    </div>
  );
}

export default UserForm;