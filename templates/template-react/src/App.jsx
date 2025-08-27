import { useState } from 'react'; 

const App = () => { 
  const [timesClicked,updateTimesClicked] = useState(0) 
  
  return (<> 
    <button onClick={() => { 
      updateTimesClicked(timesClicked+1) 
    }}> 
      Hello from React! {timesClicked} 
    </button> 
  </>)} 

export default App;