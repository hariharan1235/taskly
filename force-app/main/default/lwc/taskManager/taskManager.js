import { LightningElement, api, track, wire } from 'lwc';
import createTask from "@salesforce/apex/TaskManagerController.createTask";
import { getRecord } from 'lightning/uiRecordApi';

const FIELDS = [
    'Task__c.Name',
    'Task__c.Id',
    'Task__c.Date__c',
    'Task__c.End__c',
    'Task__c.Start__c',
    'Task__c.Task_name__c',
    'Task__c.Status__c',
    'Task__c.Category__c',
    'Task__c.Command__c'
];
export default class TaskManager extends LightningElement {
  _mode;
  readonly = false;
  showSuggestList = false;

  @api
  set mode(value) {
    this._mode = value;
    this.handleMode(value);
  }
  get mode() {
    return this._mode;
  }

  @api taskId;

  @wire(getRecord, { recordId: "$taskId", fields: FIELDS })
  wiredRecord({ error, data }) {
    if (data) {
      this.prepareDefaultValues(data);
    } else if (error) {
      console.error(error);
    }
  }

  @track defaultValues = {
    taskName: "",
    description: "",
    commands: "",
    starttime: "",
    endtime: "",
    category: "",
    date: "",
    status: "",
    category: ""
  };

  closePopupBox() {
    this.dispatchEvent(new CustomEvent("close"));
  }

  handleSave(_event) {
    if (this.isValidate()) {
      let inputData = this.getInputs();

      createTask({ taskinfo: JSON.stringify(inputData) })
        .then((res) => {
          alert(res);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }

  isValidate() {
    let isValid = true;
    let input = this.template.querySelectorAll(".Custominput");

    // check required elements
    for (let i = 0; i < input.length; i++) {
      if (input[i].value == "") {
        this.addError(input[i], "This field should not be empty");
        isValid = false;
      } else {
        this.removeError(input[i]);
      }
    }

    // check catogory validation and start , end time
    if (!(this.isCatogoryValid() && this.isTimeDurationValid())) {
      isValid = false;
    }

    return isValid;
  }

  addError(element, message) {
    let parentInputGroup = element.parentElement;
    parentInputGroup.classList.add("error");
    let childElement = parentInputGroup.querySelector(".error");
    childElement.textContent = message;
  }

  removeError(element) {
    let parentInputGroup = element.parentElement;
    parentInputGroup.classList.remove("error");
    let childElement = parentInputGroup.querySelector(".error");
    childElement.textContent = "";
  }

  isCatogoryValid() {
    let selectedCatogory = this.template.querySelector(
      'input[name = "catogory"]:checked'
    );

    // check required validation for catogory inputs..
    if (
      selectedCatogory == null ||
      selectedCatogory.value == "" ||
      selectedCatogory.value == undefined ||
      selectedCatogory.value == null
    ) {
      let catogoryError = this.template.querySelector(".catogoryError");
      catogoryError.textContent = "Please pick one";
      return false;
    } else {
      let catogoryError = this.template.querySelector(".catogoryError");
      catogoryError.textContent = "";
    }
    return true;
  }

  isTimeDurationValid() {
    let isValidTime = true;
    let startTimeElement = this.template.querySelector(
      'input[name = "starttime"]'
    );
    let endTimeElement = this.template.querySelector('input[name = "endtime"]');

    if (startTimeElement.value == "" || endTimeElement.value == "") {
      return false;
    }

    // check time duration
    let starttimeSplit = startTimeElement.value.split(":");
    let endtimeSplit = endTimeElement.value.split(":");

    let startTimeHour = parseInt(starttimeSplit[0]);
    let endTimeHour = parseInt(endtimeSplit[0]);

    let startTimeMin = parseInt(starttimeSplit[1]);
    let endTimeMin = parseInt(endtimeSplit[1]);

    if (startTimeHour > endTimeHour) {
      isValidTime = false;
      this.addError(startTimeElement, "Not Valid time duration");
      this.addError(endTimeElement, "Not Valid time duration");
    } else if (startTimeHour == endTimeHour && startTimeMin >= endTimeMin) {
      isValidTime = false;
      this.addError(startTimeElement, "Not Valid time duration");
      this.addError(endTimeElement, "Not Valid time duration");
    } else {
      this.removeError(startTimeElement);
      this.removeError(endTimeElement);
    }

    return isValidTime;
  }

  getInputs() {
    let input = this.template.querySelectorAll(".Custominput");
    let selectedCatogory = this.template.querySelector(
      'input[name = "catogory"]:checked'
    );

    let inputData = {};

    for (let i = 0; i < input.length; i++) {
      inputData[input[i].name] = input[i].value;
    }

    inputData["catogory"] = selectedCatogory.value;

    return inputData;
  }

  prepareDefaultValues(recordData) {
    if (recordData) {
      this.defaultValues = {
        taskName: recordData.fields.Task_name__c?.value || "",
        description: recordData.fields.Name?.value || "",
        commands: recordData.fields.Command__c?.value || "",
        starttime: recordData.fields.Start__c
          ? this.getFormated24hrTime(recordData.fields.Start__c.value)
          : "",
        endtime: recordData.fields.End__c
          ? this.getFormated24hrTime(recordData.fields.End__c.value)
          : "",
        date: recordData.fields.Date__c?.value || "",
        status: recordData.fields.Status__c?.value || "",
        category: recordData.fields.Category__c?.value || ""
      };
    }
  }

  getFormated24hrTime(utcTimestamp) {
    const date = new Date(utcTimestamp);
    const options = {
      timeZone: "Asia/Kolkata",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit"
    };

    const localTimeStr = date.toLocaleTimeString("en-GB", options);

    return localTimeStr;
  }

  handleMode(mode) {
    if (mode === "create") {
      this.readonly = false;
    } else if (mode === "edit") {
      this.readonly = false;
    } else if (mode === "view only") {
      this.readonly = true;
    }
  }

  handleshowSuggestList(_event) {
    // this.showSuggestList = true;
  }
  HandleHideSuggestList(_event) {
    //setTimeout(()=>{
    this.showSuggestList = false;
    //},500)
  }

  get statusOptions() {
    return [
      { label: "All", value: "All" },
      { label: "In Progress", value: "In Progress" },
      { label: "Completed", value: "Completed" }
    ];
  }
}