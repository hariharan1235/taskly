import { LightningElement } from 'lwc';

export default class RightSideBar extends LightningElement {

    isOutsideClicked = false;

    closeSideBar() {
        this.dispatchEvent(new CustomEvent('close'));
    }

    handlesideBarBox()
    {
        this.isOutsideClicked = false;
    }

    connectedCallback() {
        window.addEventListener("click", this.handleClickOutside);
    }

    disconnectedCallback() {
        window.removeEventListener("click", this.handleClickOutside);
    }

    handleClickOutside = (_event) => {

        if (this.isOutsideClicked) {
            this.closeSideBar();
        }
        this.isOutsideClicked = true;
    };
}