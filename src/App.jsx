import Counter from './tas1'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Count from '../count'
import BatsmanRun from './batsman'
import Bowler from './bowler'
import Users from './users'
import { Suspense } from 'react'
import Friends from './friends'
import ShowHideText from './tas2'
import DataFetch from './task3'

const fetchUser = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())


const fetchUsers = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  return res.json()
}
function App() {
  const friends = fetchUsers()
  const Clicked1 = () => {
    alert("Clicked Successful")
  }
  const ClickResult = (num) => {
    const sum = num + 25 ;
    alert(sum)
  }
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started With React</h1>
          <Counter></Counter>
          <ShowHideText></ShowHideText>
          <Suspense fallback= {<h2>Loading Fetch</h2>}>
              <DataFetch fetchUser = {fetchUser}></DataFetch>
          </Suspense>
      <Suspense fallback = {<h2>Loading Friends...</h2>}>
        <Friends friends = {friends}></Friends>
      </Suspense>
          <button onClick={Clicked1}>CLicked</button>
          <button onClick={() => ClickResult(56)}>CLicked2</button>
        </div>
        <Count></Count>
        <BatsmanRun></BatsmanRun>
        <Bowler></Bowler>
      <Suspense fallback = {<h2>Loading Users...</h2>}>
        <Users fetchUsers = {fetchUser}></Users>
      </Suspense>

      </section>
    </>
  )
}

export default App
