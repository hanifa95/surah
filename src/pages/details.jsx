import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Details = () => {
  const [details, setDetails] = useState([]);
  const params = useParams();
  const name = params.name;

  const getDetails = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://online-quran-api.p.rapidapi.com/surahs/" + name,
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "online-quran-api.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setDetails(responce.data);
    }
  };
  useEffect(() => {
    getDetails();
  }, []);

  return (
    <div>
      <h1 className="text-danger  text-center mt-4 pt-4">
        Chapter or Surah Details
      </h1>
      {details != null && (
        <>
          <h4 className="text-center pt-3">Verse:{details.verse}</h4>
          <p className="text-center">Audio: {details.audio} </p>
          <p className="text-center ">{details.bismillah}</p>
          <p className="text-center">SurahName: {details.surahName}</p>
        </>
      )}
    </div>
  );
};

export default Details;
