import { LightningElement,api } from "lwc";
import FLATPICKR from "@salesforce/resourceUrl/abc";
import { loadScript, loadStyle } from "lightning/platformResourceLoader";

export default class CustomDatePicker extends LightningElement {
  flatpickrInitialized = false;
  @api dateRange;


  @api
  getValue() {
    return this.dateRange;
  }

  renderedCallback() {
    if (this.flatpickrInitialized) {
      return;
    }

    this.flatpickrInitialized = true;

    Promise.all([
      loadScript(this, FLATPICKR + "/flatpickr.js"),
      loadStyle(this, FLATPICKR + "/flatpickr.css")
    ])
      .then(() => {
        this.initializeFlatpickr();
      })
      .catch((error) => {
        console.error("Error loading Flatpickr", error);
      });
  }

  initializeFlatpickr() {
    const input = this.template.querySelector("input.dateRange");
    if (input && window.flatpickr) {
      window.flatpickr(input, {
        mode: "range",
        dateFormat: "Y-m-d",
        minDate: "null"
      });
    }
  }

  handleInputchange(event) {
    this.dateRange = event.target.value;
    // const customEvent = new CustomEvent("datechange", {
    //   detail: event.target.value
    // });

    // this.dispatchEvent(customEvent);
  }


}