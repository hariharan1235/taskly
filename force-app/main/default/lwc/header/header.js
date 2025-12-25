import { LightningElement, wire } from 'lwc';
import { CurrentPageReference,NavigationMixin} from "lightning/navigation";


export default class Header extends NavigationMixin(LightningElement) {

    showSideBar = false;
    currentPageAPIName = '';
     MENU_ITEMS = [
    { label: 'Home', apiName: 'Home' },
    { label: 'Tasks', apiName: 'all_tasks__c' },
    { label: 'Calendar', apiName: 'calendar__c' },
    { label: 'Dashboard', apiName: 'Dashboard' }
];
    

    showSideBarHandle() {
        this.showSideBar = true;
    }
    handleChildClose() {
        this.showSideBar = false;
    }

    @wire(CurrentPageReference)
    printPageName(pageRef) {
        this.currentPageAPIName = pageRef ? pageRef.attributes.name : "";
        this.addActiveClass();
    }

    renderedCallback()
    {
        // alert('Render call back executed !!'+Date.now());
        this.addActiveClass();
    }

    navigatePage(event)
    {
        const navlink = event.target;
        const pageName = navlink.dataset.id;

        const pageRef = {
            type: 'comm__namedPage',
            attributes: {
                name: pageName,
            }
        };
        this[NavigationMixin.Navigate](pageRef);
    }

    addActiveClass() {
        const navlinks = this.template.querySelectorAll('.nav-menu a');
        navlinks.forEach(link => link.classList.remove("active"));

        if (this.currentPageAPIName == '') {
            return;
        }

        const navlink = this.template.querySelector(`[data-id=${this.currentPageAPIName}]`);
        if (navlink) {
            navlink.classList.add('active');
        }
    }

    TestToastShow()
    {
        const toast = this.template.querySelector('c-custom-toast');
        const variant = 'success';
        const message = 'Task has been modified..';
        const title = 'Success';
        toast.show(variant,title,message);
    }
}