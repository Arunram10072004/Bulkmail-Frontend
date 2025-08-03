import { useState } from "react";
import axios from 'axios';
import * as XLSX from "xlsx";


 function App() {

  const [masg ,setmasg] = useState("")
  const [status,setstatus] = useState(false)
  const [emailList,setemailList] = useState([])


  const handleType= (evt)=>{
    setmasg(evt.target.value)
  }

  const handlefile= (event)=>{
       const file = event.target.files[0];
    console.log(file);

    const reader = new FileReader()

    reader.onload = function(event){
        const arrayBuffer = event.target.result;
        const uint8array = new Uint8Array(arrayBuffer)

        const workbook = XLSX.read(arrayBuffer, { type: "array" });
         const SheetName = workbook.SheetNames[0]
         const workSheet = workbook.Sheets[SheetName]
        
         const emailList = XLSX.utils.sheet_to_json(workSheet,{header:'A'});
         const Totalemail  = emailList.map(function(item){return item.A})
         setemailList(Totalemail)

    }
    reader.readAsArrayBuffer(file)
  }

  const Submit = ()=>{
    setstatus(true)
    axios.post("https://backend-process-q19m.onrender.com/user",{masg:masg,emailList:emailList} )
    .then(function(data){
      if(data.data ===true){
        alert("Mail Sended Successfully")
        setstatus(false)
      }
      else{
        alert("Failed")
      }
    })
  }


  return (
    <>
    <div className="bg-blue-950 text-center text-white p-2 text-4xl font-bold">
      BulkMail
    </div>
    <div className="bg-blue-800 text-white p-2 text-center font-serif">
      <p>We Can Help Your Business With Sending Multiple Mails At Once  </p>
    </div>
    <div className="bg-blue-500 text-white text-center p-2">
      Drag and Drop
    </div>
    <div className="bg-blue-300 flex justify-center p-5">
      <textarea onChange={handleType} value={masg} placeholder="Enter your mail" className="w-[80%] h-32 px-3 outline-none rounded-sm text-black"/>
    </div>
    <div className="bg-blue-300 flex justify-center p-4">
      <input onChange={handlefile} type="file" className="border-4 border-dashed p-5"/>
    </div>
    <div className="bg-blue-300 text-center p-5">
      <p>Total Email in the File is: {emailList.length}</p>
      <button onClick={Submit} className="bg-blue-900 px-4 py-2 text-white rounded mt-2">{status?"sending":"send"}</button>
    </div>
    <div className="bg-blue-300 p-10">

    </div>
    </>

  )
}
export default App;