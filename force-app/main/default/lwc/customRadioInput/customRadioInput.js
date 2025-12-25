import { LightningElement,api } from 'lwc';

export default class CustomRadioInput extends LightningElement {
    @api options = [];
    @api label;
    @api isRequired;

}