import { Suspense, useState } from 'react'
import './App.css'
import Banner from './Component/Banner/Banner'
import Footer from './Component/Footer/Footer'
import Main from './Component/Main/Main'
import Navbar from './Component/Navbar/Navbar'
import { ToastContainer } from 'react-toastify';
const promise = fetch('/customer.json')
  .then(res => res.json())
function App() {
  const [taskStstus, setTaskStatus] = useState([]);
  const [reSolveTask, setreSolveTask] = useState([]);
  const [hide, setHide] = useState(false)

  console.log(taskStstus);
  return (
    <>
      <Navbar></Navbar>
      <Banner taskStstus={taskStstus} reSolveTask={reSolveTask}></Banner>
      <Suspense>

        <Main hide={hide} setHide={setHide} reSolveTask={reSolveTask} setreSolveTask={setreSolveTask} promise={promise} setTaskStatus={setTaskStatus} taskStstus={taskStstus}></Main>
      </Suspense>
      <Footer></Footer>
      <ToastContainer />

    </>
  )
}

export default App
