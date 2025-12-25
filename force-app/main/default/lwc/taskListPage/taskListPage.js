import { LightningElement,track } from 'lwc';

export default class TaskListPage extends LightningElement {
  connectedCallback() {
    setTimeout(() => {
      this.getAllFilterDetails();
    }, 0);
  }

  @track allFilter;

  getAllFilterDetails() {
    const filterBox = this.template.querySelector("c-filter-sort-box").getAllFilterDetails();
    this.allFilter =filterBox ;
  }

  handleFilterChange(event) {
    this.allFilter = { ...event.detail };
  }
}