// import Coordinates from "./components/ObjectVal"
import ShowRandomNumber from "./components/Random_numbers"
// import Counter from "./components/counter"
export default function App(){
  return(
    <>
      <h1 style={{ textAlign: "center" }}>Random Numbers</h1>

      <ShowRandomNumber arr={[1,3,6]}/>
{/* 
      <Counter initialState={0}/>
      <Counter initialState={10}/>
      <Counter initialState={100}/> */}

      {/* <Coordinates/> */}


    </>
  )
}
