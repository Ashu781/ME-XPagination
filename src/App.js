import React, {useState,useEffect} from "react";
import axios from "axios";

function App() {

  let [data,setData] = useState([]);
  let [pageNo, setPageNo] = useState(1);
  let [filteredData,setFilteredData] = useState([]);


//on initial render
  useEffect(()=>{
    async function getData(){
      try{
       let response = await axios.get("https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json");
       setData(response.data);
       setFilteredData(response.data.slice(0,10))
      }
      catch(err){
        alert("failed to fetch data");
      }
    }
    getData(); 
  },[]);


//every time the pageNo changes
    useEffect(()=>{
      function getFilteredData(){
        let lowerLimit = (pageNo-1)*10;
        let upperLimit = pageNo*10;
        setFilteredData(data.slice(lowerLimit,upperLimit));
      }
      getFilteredData();
  },[pageNo]);



//next function

function next(){
  if (pageNo === 5)
    return;
  else
    setPageNo(pageNo+1);
}


//previous function

function previous(){
  if (pageNo === 1)
    return;
  else
    setPageNo(pageNo-1);
}



  return (
  <>
    <h1 style={{textAlign:"center"}}>Employee Data Table</h1>
     <table style={{width:"99%",margin:"30px auto", borderCollapse:"collapse",borderBottom:"4px solid #328E6E"}}>
      <thead>
        <tr style={{backgroundColor:"#328E6E",color:"white"}}>
          <th style={{width:"10%",padding:"16px 12px", textAlign:"left"}}>ID</th>
          <th style={{width:"30%",padding:"16px 8px", textAlign:"left"}}>Name</th>
          <th style={{width:"40%",padding:"16px 8px", textAlign:"left"}}>Email</th>
          <th style={{width:"20%",padding:"16px 8px", textAlign:"left"}}>Role</th>
        </tr>
      </thead>

      <tbody>
        {
          filteredData.map((ele)=>(
            <tr style={{borderBottom:"0.5px solid grey"}}>
              <td style={{padding:"14px 12px", textAlign:"left"}}>{ele.id}</td>
              <td style={{padding:"14px 8px", textAlign:"left"}}>{ele.name}</td>
              <td style={{padding:"14px 8px", textAlign:"left"}}>{ele.email}</td>
              <td style={{padding:"14px 8px", textAlign:"left"}}>{ele.role}</td>
            </tr>
          ))
        }
      </tbody>
    </table>

    <div style={{width:"8%", margin:"10px auto",display:"flex",justifyContent:"space-between"}}>
    <button style={{backgroundColor:"#328E6E",padding:"8px 12px",color:"white",border:"none",borderRadius:"6px"}} onClick={previous}>Previous</button>
    <div style={{display:"inline", backgroundColor:"#328E6E",padding:"8px",color:"white",borderRadius:"6px"}}>{pageNo}</div>
    <button style={{backgroundColor:"#328E6E",padding:"8px 12px",color:"white",border:"none",borderRadius:"6px"}} onClick={next}>Next</button>
    </div>

  </>
  );
}

export default App;
