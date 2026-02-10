import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  taskList: []
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.taskList.push(action.payload);
    },

    deleteTask: (state, action) => {
      let temp = [];

      for (let i = 0; i < state.taskList.length; i++) {
        if (state.taskList[i].id !== action.payload) {
          temp.push(state.taskList[i]);
        }
      }

      state.taskList = temp;
    }
  }
});

export const { addTask, deleteTask } = taskSlice.actions;
export default taskSlice.reducer;
