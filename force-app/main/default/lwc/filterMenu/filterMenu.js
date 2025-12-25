import { LightningElement, track,api } from "lwc";

const DEFAULT_STATUS = "All";
const DEFAULT_CATOGORY = "All";
const DEFAULT_DATE_RANGE = "All";

export default class FilterPopUp extends LightningElement {
  value = "All";
  showFilterBox = false;
  isClickedFilterIcon = false;

  @api
  getFilterValue() {
    return this.filterValue;
  }

  @track filterValue = {
    status: DEFAULT_STATUS,
    category: DEFAULT_CATOGORY,
    dateRange: DEFAULT_DATE_RANGE
  };

  get catogoryOptions() {
    return [
      { label: "All", value: "All" },
      { label: "Office work", value: "Office work" },
      { label: "Personal work", value: "Personal work" },
      { label: "Wellness", value: "Wellness" },
      { label: "Others", value: "Others" }
    ];
  }

  get statusOptions() {
    return [
      { label: "All", value: "All" },
      { label: "In Progress", value: "In Progress" },
      { label: "Completed", value: "Completed" }
    ];
  }

  handleFilterIconClick(_event) {
    this.showFilterBox = !this.showFilterBox;
  }

  handleCancelClick() {
    this.showFilterBox = false;
  }

  handleReset() {
    this.filterValue.status = DEFAULT_STATUS;
    this.filterValue.category = DEFAULT_CATOGORY;
    this.filterValue.dateRange = DEFAULT_DATE_RANGE;
  }

  handleApplyClick() {
    this.showFilterBox = false;

    this.filterValue = this.getInputValues();

    const customEvent = new CustomEvent("filterchange", {
      detail: this.filterValue
    });

    this.dispatchEvent(customEvent);
  }

  @api
  getInputValues() {

    let inputsValue = {};

    //const comboBox = this.template.querySelectorAll("lightning-combobox");

    const dropdowns = this.template.querySelectorAll("c-custom-drop-down");

    dropdowns.forEach((dropdown) => {
      inputsValue[dropdown.name] = dropdown.getValue();
    });

   
    // for (let i = 0; i < comboBox.length; i++) {
    //   inputsValue[comboBox[i].name] = comboBox[i].value;
    // }

    const dateRange = this.template
      .querySelector("c-custom-date-picker")
      .getValue();

    inputsValue.dateRange = dateRange;

    return inputsValue;

  }
}