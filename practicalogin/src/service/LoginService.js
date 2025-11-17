import { environment } from "@/environments/enviroment";
import axios from "axios";

export default class LoginService {


    loadLogin(user) {

        return new Promise((resolve) => {
            let request = 'Auth/Login';
            let url = environment.url + request;
            let jwt = '';


            axios.post(url, user)
                .then(response => {
                    jwt = response.data.response;
                    localStorage.setItem('token', jwt);
                    resolve(jwt);
                })
                .catch(error => {
                    console.error("There was an error!", error);
                });
        })
    }

}