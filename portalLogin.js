import { LightningElement } from 'lwc';

import LOGIN_BG from '@salesforce/resourceUrl/AurionBG';
import LOGO from '@salesforce/resourceUrl/AurionLogo';
import USER_ID from '@salesforce/user/Id';

export default class PortalLogin extends LightningElement {

    username = '';
    password = '';
    showError = false;

    backgroundImage = LOGIN_BG;
    logoUrl = LOGO;

    demoUsername = 'demo.user';
    demoPassword = 'Password123';

    connectedCallback(){

        /*
        If user already logged in
        DO NOT allow login page
        */
        if(USER_ID){
            window.location.replace('/home');
        }

    }

    get backgroundStyle() {
        return `background-image:url("${this.backgroundImage}");
                background-size:cover;
                background-position:center;
                background-repeat:no-repeat;`;
    }

    handleUsername(event){
        this.username = event.target.value;
    }

    handlePassword(event){
        this.password = event.target.value;
    }

    handleLogin(){

        if(
            this.username === this.demoUsername &&
            this.password === this.demoPassword
        ){
            this.showError = false;
            window.location.assign('/home');
        }
        else{
            this.showError = true;
        }
    }

    handleForgot(){
        alert('Forgot Password clicked');
    }

}
