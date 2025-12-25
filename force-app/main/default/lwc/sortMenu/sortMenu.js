import { api, LightningElement, track } from "lwc";

export default class SortPopUp extends LightningElement {
  showSortBox = false;
  isSortorItemsClicked = false;
  currectId = 1;
  @track sortItems = [
    {
      id: 1,
      label: "None",
      showTick: true,
      showAsscending: false,
      showDescending: false
    },
    {
      id: 2,
      label: "Time",
      showTick: false,
      showAsscending: false,
      showDescending: false
    },
    {
      id: 3,
      label: "Priority",
      showTick: false,
      showAsscending: false,
      showDescending: false
    },
    {
      id: 4,
      label: "Category",
      showTick: false,
      showAsscending: false,
      showDescending: false
    },
    {
      id: 5,
      label: "Status",
      showTick: false,
      showAsscending: false,
      showDescending: false
    }
  ];

  handleSortItemClick(event) {
    this.isSortorItemsClicked = true;
    const selectedId = event.currentTarget.dataset.id;
    this.currectId = selectedId;
    for (const item of this.sortItems) {
      if (item.id == selectedId) {
        this.toggleSortState(item);
      } else {
        item.showTick = false;
        item.showAsscending = false;
        item.showDescending = false;
      }
    }
    // pass custom event
    const customEvent = new CustomEvent("sortchange", {
      detail: this.getSortInfobyId(selectedId)
    });

    this.dispatchEvent(customEvent);
  }

  toggleSortState(item) {
    if (item.label === "None") {
      item.showTick = true;
      item.showAsscending = false;
      item.showDescending = false;
    } else if (!item.showTick && !item.showAsscending && !item.showDescending) {
      item.showTick = false;
      item.showAsscending = true;
      item.showDescending = false;
    } else {
      item.showTick = false;
      item.showAsscending = !item.showAsscending;
      item.showDescending = !item.showDescending;
    }
  }

  handleSortIconClick(_event) {
    this.isSortorItemsClicked = true;
    this.showSortBox = true;
  }

  getSortInfobyId(id) {
    if (this.sortItems.length >= id) {
      return {
        sortBy: this.sortItems[id - 1].label,
        sortType: this.sortItems[id - 1].showDescending ? "DESC" : "ASC"
      };
    } else {
      console.error("Index issue in sortPopUp.js --> line 96");
      return {
        sortBy: this.sortItems[0].label,
        sortType: ""
      };
    }
  }

  connectedCallback() {
    window.addEventListener("click", this.handleClickOutside);
  }

  disconnectedCallback() {
    window.removeEventListener("click", this.handleClickOutside);
  }

  handleClickOutside = (_event) => {
    if (!this.isSortorItemsClicked) {
      this.closeDropdown();
    }
    this.isSortorItemsClicked = false;
  };

  closeDropdown = () => {
    this.showSortBox = false;
  };

  @api
  getSortDetails()
  {
    return this.getSortInfobyId(this.currectId);
  }
}