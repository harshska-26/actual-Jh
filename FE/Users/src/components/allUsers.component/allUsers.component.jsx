import { useState } from "react";
import {
  addUserService,
  delAllUsersService,
  delUserService,
  getUsersService,
  updateUserService,
} from "../../services/api.services";
import { useEffect } from "react";
import { EachUser } from "../eachUser.component/EachUsers.component";

export const AllUsers = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    id: self.crypto.randomUUID(),
    name: "",
    email: "",
    age: "",
  });

  const DataService = async () => {
    const res = await getUsersService();
    setAllUsers(res.users);
  };

  useEffect(() => {
    DataService();
  }, []);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditClick = (userToEdit) => {
    setIsEditing(true);
    setFormData({
      id: userToEdit.id,
      name: userToEdit.name,
      email: userToEdit.email,
      age: userToEdit.age,
    });
  };

  const saveEdit = async () => {
    if (isEditing) {
      const updatedList = allUsers.map((eachUser) =>
        eachUser.id === formData.id ? formData : eachUser,
      );
      setAllUsers(updatedList);
    } else {
      setAllUsers([...allUsers, formData]);
      await addUserService(formData) ? true : false;
    }
    const check = await updateUserService(formData);
    if (check) {
      resetForm();
      DataService();
    }
  };

  const resetForm = () => {
    setIsEditing(false);
    const newID = self.crypto.randomUUID();
    setFormData({
      id: newID,
      name: "",
      email: "",
      age: "",
    });
  };

  const handleDelete = async (id) => {
    const localUpdate = allUsers.filter((eachUser) => eachUser.id !== id);
    setAllUsers(localUpdate);
    const check = await delUserService(id);
    if (check) {
      DataService();
    }
  };

  const handleDelAll = async() => {
    await delAllUsersService();
  }

  return (
    <div>
      <div className="hero-container">
        <input
          name="name"
          type="text"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleInput}
        />
        <input
          name="email"
          type="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleInput}
        />
        <input
          name="age"
          type="number"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleInput}
        />
        <button onClick={saveEdit}>
          {isEditing ? "Confirm Changes" : "Add User"}
        </button>
      </div>
      <div className="all-events-container">
        {allUsers.map((eachUser) => {
          return (
            <EachUser
              e={eachUser}
              handleDel={handleDelete}
              handleEdit={handleEditClick}
            />
          );
        })}
      </div>
    </div>
  );
};
