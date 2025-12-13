import React, { useEffect, useRef, useState } from "react";
import Header from "./Header";
import Form from "./Form";
import Work from "./Work";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPath";
import userAuth from "../hooks/userAuth";
const Todo = () => {
  userAuth();
  const [task, setTask] = useState("");
  const [tasksList, setTasksList] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const handleUpdateTask = async (id) => {
    try {
      const response = await axiosInstance.put(API_PATHS.TASK.UPDATE(id));
      fetchAllTasks();
    } catch (error) {
      if (error.response || error.response.data.message) {
        console.error(
          "something went wrong in backend : ",
          error.response.data.message
        );
      } else {
        console.error("something went wrong : ", error);
      }
    }
  };
  const handleDeleteTask = async (id) => {
    try {
      const response = await axiosInstance.delete(API_PATHS.TASK.DELETE(id));
      fetchAllTasks();
    } catch (error) {
      if (error.response || error.response.data.message) {
        console(
          "something went wrong in backend : ",
          error.response.data.message
        );
      } else {
        console.error("something went wrong : ", error);
      }
    }
  };
  const fetchAllTasks = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.TASK.GET_ALL);
      if (response?.data) {
        setTasksList(response.data);
      }
    } catch (error) {
      console.error(
        "something went wrong : ",
        error?.response?.data?.message || error
      );
    }
  };

  const logoutHandler = () => {
    localStorage.clear();
    navigate("/login");
  };
  const addTask = async (event) => {
    if (!task) {
      setError("Please enter the task");
      return;
    }
    setError("");
    try {
      const response = await axiosInstance.post(API_PATHS.TASK.ADD, {
        text : task
      });
      fetchAllTasks();
    } catch (error) {
      if (error.response || error.response.data.message) {
        setError("Something went wrong. Please try again");
        console.error(" backend server error : ", error);
      } else {
        setError("Something went wrong. Please try again");
        console.error(" something went wrong : ", error);
      }
    }
  };
  const onChange = (value) => {
    setTask(value);
  };

  const tasksElement = tasksList.map((item) => {
    return (
      <Work
        task={item}
        key={item.id}
        handleDeleteTask={handleDeleteTask}
        handleUpdateTask={handleUpdateTask}
      />
    );
  });

  useEffect(() => {
    fetchAllTasks();
  }, []);

  return (
    <div className="todo">
      <Header />
      <Form addTask={addTask} onChange={onChange} />
      <div>{tasksElement.length!==0? tasksElement : "Today, tasks are not added yet"}</div>
      {error && <p className="error">{error}</p>}
      <button className="logout-btn" onClick={logoutHandler}>
        Logout
      </button>
    </div>
  );
};

export default Todo;
