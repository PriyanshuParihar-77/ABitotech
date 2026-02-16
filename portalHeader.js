import { LightningElement } from 'lwc';
import LOGO from '@salesforce/resourceUrl/AurionLogo';
import USER_ID from '@salesforce/user/Id';

export default class PortalHeader extends LightningElement {

    logoUrl = LOGO;

    /* Salesforce default avatar */
    profilePhoto = '/img/default_avatar.png';

    showHeader = false;

    connectedCallback(){

        /*
        In Experience Cloud:
        USER_ID always exists for logged-in users.
        Guest user → header hidden.
        */
        if(USER_ID){
            this.showHeader = true;
        }

    }

    navigate(path){
        window.location.assign(path);
    }

    goHome(){ this.navigate('/home'); }
    goEnrollment(){ this.navigate('/enrollment'); }
    goTasks(){ this.navigate('/tasks'); }
    goResources(){ this.navigate('/resources'); }
    goAnalytics(){ this.navigate('/analytics'); }

    handleSearch(e){
        console.log('search:', e.target.value);
    }

}
