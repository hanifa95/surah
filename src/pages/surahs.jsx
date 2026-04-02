import axios from "axios";
import { useEffect, useState } from "react";

const Surahs = () => {
  const [surahs, setSurahs] = useState("");

  const getSurahs = async () => {
    const responce = await axios({
        method: 'GET',
        url: 'https://online-quran-api.p.rapidapi.com/surahs',
        headers: {
          'x-rapidapi-key': '63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80',
          'x-rapidapi-host': 'online-quran-api.p.rapidapi.com',
          'Content-Type': 'application/json'
        }
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setSurahs(responce.data.surahList);
    }
  };
  useEffect(() => {
    getSurahs();
  }, []);

  return (
    <div className="container-fluid">
      <h2 className="text-center pt-5 pb-3 text-success">Surahs Lists</h2>
       {surahs.length > 0 && (
        <div className="row">
            {surahs.map((i)=> (
                <div className="col-3 ms-5 pt-2 pb-3 mb-5 me-2 card bg-dark text-center p-2 text-white bg-opacity-75">
                    <p>{i.number}</p>
                    <p>{i.name}</p>
                    <p>{i.bangla}</p>
                    <p>{i.source}</p>
                    <a href={"/details/" + i.name}>More Details</a>
                </div>
            ))}
        </div>
       )}   

      
    </div>
  );
};

export default Surahs;