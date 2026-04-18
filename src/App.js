import logo from './logo.svg';
import './App.css';
import React, { useState, } from 'react';
import {createWorker} from "tesseract.js";




function App() {

  const [part1Result, setPart1Result] = useState('');
  const [isPart1Loading, setIsPart1Loading] = useState(false);
  const [part2File, setPart2File] = useState(null);
  const [part2Result, setPart2Result] = useState('');
  const [isPart2Loading, setIsPart2Loading] = useState(false);
  const [part3File, setPart3File] = useState(null);
  const [part3Result, setPart3Result] = useState('');
  const [isPart3Loading, setIsPart3Loading] = useState(false);

  const [selected, setSelected] = useState([]);




  const handleCheckboxChange = (event) => {
    const { value, checked } = event.target;
    // Add value if checked, remove if unchecked
    if (checked) {
      setSelected([...selected, value]);
    } else {
      setSelected(selected.filter((item) => item !== value));
    }
  };
  
  

  // store the image
  const handlePart2ImageChange = async (e) => {
    
    const file = e.target.files[0];
    if (!file) return;
    setPart2File(e.target.files[0])


  };
  // store the image
  const handlePart3ImageChange = async (e) => {
    
    const file = e.target.files[0];
    if (!file) return;
    setPart3File(e.target.files[0])

  };


  return (
  <>
    {/* <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div> */}
    <div style={{ padding: '20px' }}>
      <h3>Tesseract.js React OCR demo</h3>
      <div style={{marginBottom:'20px'}}>
        part 1
      </div>
      <img src= 'https://tesseract.projectnaptha.com/img/eng_bw.png' width={'400px'}/>
      <div style={{marginBlock:'10px'}}>
        <button  onClick={async()=>{
          setIsPart1Loading(true)
          setPart1Result('')
          const worker = await createWorker('eng')
          const result = await worker.recognize('https://tesseract.projectnaptha.com/img/eng_bw.png');
          setPart1Result(result.data.text)
          setIsPart1Loading(false)
        }}>
          {isPart1Loading ? "..." : "recognize" }
        </button>
       </div>
      <strong>Identification result:</strong>
        <p>{part1Result}</p>
      <div style={{marginBottom:'20px'}}>
        part 2
      </div>
      <input type="file" accept="image/*" onChange={handlePart2ImageChange} />
    <div style={{marginBlock:'10px'}}>
      <button  onClick={async()=>{
        if(!part2File) return;
        const worker = await createWorker('eng')
        setIsPart2Loading(true);
        setPart2Result('')
        const { data: { text } } = await worker.recognize(part2File);
        setPart2Result(text);
        setIsPart2Loading(false);
        worker.terminate();
       
      }}>
        {isPart2Loading ? "..." : "recognize"}
      </button>
     </div>
      <div style={{ marginTop: '20px', whiteSpace: 'pre-wrap' }}>
        <strong>Identification result:</strong>
        <p>{part2Result}</p>
      </div>
      <div style={{marginBottom:'20px'}}>
        part 3
      </div>
       <input type="file" accept="image/*" onChange={handlePart3ImageChange} />
       <div>
        {['English', 'Chinese', 'Korean'].map((opt) => (
          <label key={opt}>
            <input
              type="checkbox"
              value={opt}
              checked={selected.includes(opt)}
              onChange={handleCheckboxChange}
            />
            {opt}
          </label>
        ))}
      </div>
      <div style={{marginBlock:'10px'}}>
        <button  onClick={async()=>{

          let selectedLanguage = []
          if (selected.includes("English")){
            selectedLanguage.push('eng')
          }
          if (selected.includes("Chinese")){
            selectedLanguage.push('chi_tra')
          }
          if (selected.includes("Korean")){
            selectedLanguage.push('kor')
          }
          
          const worker = await createWorker(selectedLanguage,1, {
              logger: m => {
                console.log(m)
                
              },
          })
          setIsPart3Loading(true);
          setPart3Result('')
          const { data: { text } } = await worker.recognize(part3File);
          setPart3Result(text);
          setIsPart3Loading(false);
          worker.terminate();
          
        }}>
          {isPart3Loading ? "..." : "recognize"}
        </button>
        
      </div>
      <div style={{ marginTop: '20px', whiteSpace: 'pre-wrap' }}>
        <strong>Identification result:</strong>
        <p>{part3Result}</p>
      </div>
       
    </div>
  </>
  );
}

export default App;
