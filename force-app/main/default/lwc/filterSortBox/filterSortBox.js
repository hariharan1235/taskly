import { api, LightningElement, track } from "lwc";

export default class TaskFilters extends LightningElement {
  showFilterBox = false;
  showSortBox = false;

  @track allFilter = {};

  handleFilterchanged(event) {
    let filtervalues = event.detail;
    this.allFilter.filter = filtervalues;
    this.passChangedToTaskList();
  }
  handleSortChange(event) {
    let sortValues = event.detail;
    this.allFilter.sort = sortValues;
    this.passChangedToTaskList();
  }
  handleSearchChange(event) {
    let searchValue = event.target.value;
    this.allFilter.search = searchValue;
    this.passChangedToTaskList();
  }

  passChangedToTaskList() {
    const customEvent = new CustomEvent("filtermodified", {
      detail: this.allFilter
    });

    this.dispatchEvent(customEvent);
  }

  @api
  getAllFilterDetails() {
    const filterDetails = this.template.querySelector("c-filter-menu").getFilterValue();
    const sortDetails = this.template.querySelector("c-sort-menu").getSortDetails();
    const searchKey = this.template.querySelector(".search-input").value;

    this.allFilter.filter = filterDetails;
    this.allFilter.sort = sortDetails;
    this.allFilter.search = searchKey;

    return this.allFilter;
  }
}