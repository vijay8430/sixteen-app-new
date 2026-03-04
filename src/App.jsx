import { Provider } from "react-redux"
import CounterApp from "./components/CounterApp"
import { store } from "./app/store"
import Navbar from "./components/Navbar"
import TodoApp from "./components/TodoApp"
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import DisplayUser from "./components/DisplayUser"
import DisplayPost from "./components/DisplayPost"
const App = () => {
    return (
        <Provider store={store}>

            <BrowserRouter>
                <Navbar />

                <Routes>
                    <Route path="/" element={<TodoApp />} />
                    <Route path="/counter-app" element={<CounterApp />} />
                    <Route path="/all-users" element={<DisplayUser/>} />
                    <Route path="/all-post" element={<DisplayPost/>} />
                </Routes>
            </BrowserRouter>
        </Provider>
    )
}

export default App