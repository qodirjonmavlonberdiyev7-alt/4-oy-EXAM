// import { useEffect, useState } from "react";


export default function App() {
  //  const [data, setData] = useState([]);
  // const [User, setUser] = useState("");
  // const [Task, setTask] = useState("");
  // const [Deadline, setDeadline] = useState("");
  // const [editId, setEditId] = useState(null);

  // const reset = () => {
  //   setEditId(null);
  //   setUser("");
  //   setTask("");
  //   setDeadline("");
  // };

  // //get
  // const getData = () => {
  //   fetch("http://localhost:4001/task/get_all_tasks")
  //     .then((res) => res.json())
  //     .then((info) => setData(info))
  //     .catch((error) => console.log(error.message));
  // };

  // //delete

  // const deleteData = (id) => {
  //   fetch("http://localhost:3000/delete_data/" + id, {
  //     method: "DELETE",
  //     headers: {
  //       "Content-type": "application/json",
  //     },
  //   })
  //     .then((res) => res.json())
  //     .then((info) => {
  //       toast.error(info.message);
  //       getData();
  //     })
  //     .catch((error) => console.log(error.message));
  // };

  // //add
  // const addData = (event) => {
  //   event.preventDefault();
  //   if (editId) {
  //     fetch("http://localhost:3000/update_data/" + editId, {
  //       method: "PUT",
  //       headers: {
  //         "Content-type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         User,
  //         Task,
  //         Deadline,
  //       }),
  //     })
  //       .then((res) => res.json())
  //       .then((info) => {
  //         toast.success(info.message);
  //         getData();
  //         reset();
  //       })
  //       .catch((error) => console.log(error.message));
  //   } else {
  //     fetch("http://localhost:3000/add_data", {
  //       method: "POST",
  //       headers: {
  //         "Content-type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         User,
  //         Task,
  //         Deadline,
  //       }),
  //     })
  //       .then((res) => res.json())
  //       .then((info) => {
  //         toast.info(info.message);
  //         getData();
  //         reset();
  //       })
  //       .catch((error) => console.log(error.message));
  //   }
  // };

  // useEffect(() => {
  //   getData();
  // }, []);

  // //update or edit
  // const updateData = (event) => {
  //   setEditId(event.id);
  //   setUser(event.User);
  //   setTask(event.Task);
  //   setDeadline(event.Deadline);
  // };
  // console.log(data)



  return (
    <div className="box">
      <h1 className="header">TODOLIST</h1>
      <form action="" className="form">
        <input type="text" className="form-input" placeholder="what needs to be done?" />
        <button type="submit" className="form-button">+</button>
      </form>
      <div className="todobox">
        <ul>
          {data.map(item => (
          <li className="item" key={item.id}>
            <input type="checkbox" />
            <p className="item-text">{item.task}</p>
            <button type="button" className="edit-btn">
              ✏️
            </button>
            <button type="button" className="delete-btn">
              ❌
            </button>
          </li>
          ))}
        </ul>
      </div>
      <div className="footer">
        <div></div>
        <button type="button" className="remove-btn">
          Remove checked X
        </button>
      </div>
    </div>
  );
}

