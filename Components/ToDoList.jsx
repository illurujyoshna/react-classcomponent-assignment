import React, { Component } from "react";


class ToDoList extends Component {
    constructor() {
        super();
        this.state = {
            todos: [],
            input: ""
        };
    }
    addTodo = () => {
        if (this.state.input.trim() === "")
            return;

        const newTodo = {
            id: Date.now(),
            text: this.state.input
        };

        this.setState({
            todos: [...this.state.todos, newTodo],
            input: ""
        });
    };
    deleteTodo = (id) => {
        this.setState({
            todos: this.state.todos.filter((td) => td.id !== id)
        });
    };

    render() {
        const container = {
            maxWidth: "400px",
            margin: "20px auto",
            padding: "20px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            fontFamily: "Arial"
        };

        const inputBox = {
            padding: "8px",
            width: "65%",
            borderRadius: "5px",
            border: "1px solid gray"
        };

        const addBtn = {
            padding: "8px 12px",
            marginLeft: "10px",
            background: "black",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
        };

        const liStyle = {
            padding: "8px",
            marginBottom: "8px",
            background: "#a548bcff",
            borderRadius: "5px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
        };

        const deleteBtn = {
            background: "red",
            color: "white",
            border: "none",
            padding: "5px 8px",
            borderRadius: "4px",
            cursor: "pointer"
        };

        return (
            <div style={container}>
                <h2>ToDo List </h2>

                <input
                    value={this.state.input}
                    onChange={(e) => this.setState({ input: e.target.value })}
                    placeholder="Enter todo"
                    style={inputBox}
                />
                <button onClick={this.addTodo} style={addBtn}>Add</button>

                <ul style={{ padding: 0, marginTop: "20px", listStyle: "none" }}>
                    {this.state.todos.map((todo) => (
                        <li key={todo.id} style={liStyle}>
                            {todo.text}
                            <button onClick={() => this.deleteTodo(todo.id)} style={deleteBtn}>
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }

}


export default ToDoList;
