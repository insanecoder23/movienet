import axios from "axios"


let instance = axios.create({ 
    baseURL:'https://api.themoviedb.org/3/',
    headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhMTg4NGEwMDViYWY5MzMzMWMyNTlkODFlNTJhYTNlMSIsIm5iZiI6MTc1NzI1NDIxNC4xMDIwMDAyLCJzdWIiOiI2OGJkOTI0NjA1MDJhYWMzNDc5NDc2ZDQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.AadRhpCHJsqYDBAWpYicof0z9kdyeecr5NpYvhlF5hA'
  }
});

export default instance;
