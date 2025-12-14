import axios from "axios";


const apiurl=axios.create(
    {
        baseURL:"https://foodhubbackend-w983.vercel.app/",
    }
);
//attach  the token with every request
apiurl.interceptors.request.use((config) => {
    //get the token from the local storage
    const token=localStorage.getItem("token");

    //put the token in authorization headers
    if (token){
        config.headers.Authorization =`Bearer ${token}`;
    }
    return config;

});


export default apiurl;