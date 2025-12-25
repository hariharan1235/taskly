import { LightningElement, track,api } from 'lwc';
import getTaskList from "@salesforce/apex/TaskListController.getTaskList";

const DEFAULT_PAGE_NUMBER = 1;

export default class TaskTable extends LightningElement {
  totalPage = 1;
  currentPage = 1;
  showTaskCreatePopup = false;
  taskId;
  @track taskList = [];

  _allFilters;
  @api
  get allFilters() {
    return this._allFilters;
  }
  set allFilters(value) {
    this._allFilters = value;
    if (value) {
      this.currentPage = DEFAULT_PAGE_NUMBER;
      this.getTaskList(JSON.stringify(this._allFilters), DEFAULT_PAGE_NUMBER);
    }
  }

  getTaskList(filterInfo, pageNumber) {
    getTaskList({ filterInfo: filterInfo, pageNumber: pageNumber })
      .then((result) => {
        this.totalPage = result.totalPage;
        this.taskList = this.prepareTaskList(result.taskList);
        console.table(result);
      })
      .catch((error) => {
        this.showToast("error", "Error", error.body.message);
        console.log("error " + JSON.stringify(error));
      });
  }

  prepareTaskList(taskList) {
    for (let i = 0; i < taskList.length; i++) {
      taskList[i].statusClassname = this.getStatusClassName(
        taskList[i].Status__c
      );
    }
    return taskList;
  }

  getStatusClassName(status) {
    switch (status) {
      case "In Progress":
        return "status in-progress";
      case "Completed":
        return "status completed";
      case "Pending":
        return "status pending";
      default:
        return "status pending";
    }
  }

  handlePageChanged(event) {
    this.currentPage = event.detail;
    this.getTaskList(JSON.stringify(this.allFilters), this.currentPage);
  }
  showToast(variant, title, message) {
    const toast = this.template.querySelector("c-custom-toast");
    toast.show(variant, title, message);
  }
  showTaskInfo(event) {
    let taskId = event.currentTarget.dataset.taskId;
    this.taskId = taskId;
    this.showTaskCreatePopup = true;
  }
  handleTaskFormPopUpClose()
  {
    this.showTaskCreatePopup = false;
  }
}