import { LightningElement } from 'lwc';
import { loadStyle } from 'lightning/platformResourceLoader';
import GLOBAL_STYLE from '@salesforce/resourceUrl/GlobalCss';
/**
 * @slot default
 */
export default class TasklySiteLayout extends LightningElement {

    connectedCallback() {
        loadStyle(this, GLOBAL_STYLE)
            .then(() => {
                console.log('GLOBAL CSS loaded successfully');
            })
            .catch(error => {
                console.error('Error loading GLOBAL CSS:', error);
            });
    }
}