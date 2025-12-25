import { LightningElement,api,track } from 'lwc';

export default class CustomDropDown extends LightningElement {
  isOpen = false;
  selectedValue;
  @api name; // identifier
  @api options;
  @api label;

  @api
  get value() {
    return this.selectedValue;
  }
  set value(val) {
    if (val !== undefined && val !== null && this.isValidOption(val)) {
      this.selectedValue = val;
    }
  }

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  get comboboxClass() {
    return `slds-combobox slds-dropdown-trigger slds-dropdown-trigger_click ${
      this.isOpen ? "slds-is-open" : ""
    }`;
  }

  handleOptionSelect(event) {
    const selectedOption = event.currentTarget.dataset.value;
    this.selectedValue = selectedOption;
    this.isOpen = false;
  }

  isValidOption(value) {
    return this.options?.some((opt) => opt.value === value);
  }

  @api
  getValue() {
    return this.selectedValue;
  }
}