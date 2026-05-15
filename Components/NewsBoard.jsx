import { useEffect, useState } from "react"
import { NewsItem } from "./NewsItem";


export const NewsBoard = ({category}) => {

  const [articles,setArticles]=useState([]);
  useEffect(() => {
    //let url = `https://newsapi.org/v2/top-headlines?q=trump&apiKey=${import.meta.env.VITE_API_KEY}`;
    //const apiKey = process.env.VITE_API_KEY;
   /* let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`; */
   let url =
`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;
   //let url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;
    console.log("API KEY from env:", import.meta.env.VITE_API_KEY);
    console.log(import.meta.env);

    fetch(url)
      .then(response => response.json())
      .then(data => setArticles(data.articles));
  }, [category]);


  
  return (
    <div className="center-wrapper" style={{}}>
      <h2 className="text-center" style={{ marginTop: "2px" }}>
  <span style={{ backgroundColor: "rgb(220,53,69)", color: "white", padding: "1px 8px", borderRadius: "4px" }}>
    Breaking
  </span>{' '}
  <span>News</span>
</h2>
      {
        articles.map((news,index)=>{

          return <NewsItem key={index} title={news.title} description={news.description} ur={news.url} urlToImage={news.urlToImage} />

        })
      }
    </div>
  )
}

