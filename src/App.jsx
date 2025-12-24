import axios from "axios";
import React, { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erorr, setError] = useState(null);
  useEffect(() => {
    const FetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/post");
        setData(res.data);
      console.log(res);
      
        
      } catch (err) {
        setError(err.message);
        console.log(err.message);
      } finally {
        setLoading(false);
      }
    };
    FetchData();
  }, []);
  if (erorr)
    return <p className="text-red-800 text-center text-5xl">erorr {erorr} </p>;
  return (
    <div className="w-full grid grid-cols-4 gap-4">
      {loading ? (
        Array.from({ length: 8 }).map((_, index) => (
          <div
            className="col-span-1 h-[350px] bg-red-700 rounded-[10px] "
            key={index}
          >
            <img
              className="w-full h-3/4 rounded-t-[10px ] bg-gray-400"
            />
            <div className="bg-gray-500 h-1/4 text-white rounded-b-[10px] px-5 py-2">
              <p className="bg-gray-400"> </p>
               <p className="bg-red-400"> </p>
            </div>
          </div>
        ))
      ) : (
        data.map((value) => (
        <div
          key={value.id}
          className="col-span-1 h-[350px] bg-gray-400 rounded-[10px] "
        >
          <img
            src={value.image[0]?.img_url}
            className="w-full h-3/4 rounded-t-[10px]"
            alt={value.title}
          />
          <div className="bg-gray-500 h-1/4 text-white rounded-b-[10px] px-5 py-2">
    
            <p>{value.title}</p>
             <p>{value.content}</p>
           
          </div>
        </div>
      ))
      )}
    </div>
  );
}

export default App;
