import { ViewModelBridge } from "./shared.js";

class PageTwoViewModel {
  receivedFromPageOne = document.getElementById("receivedFromPageOne");
  replyInput = document.getElementById("messageToPageOne");
  sendBackButton = document.getElementById("sendBackToPageOne");

  constructor() {
    this.render();
    this.sendBackButton.addEventListener("click", () => this.sendBack());
  }

  render() {
    this.receivedFromPageOne.textContent = ViewModelBridge.readForPageTwo();
  }

  sendBack() {
    ViewModelBridge.sendFromPageTwo(this.replyInput.value.trim() || "Hi from Page 2");
    window.location.href = "index.html";
  }
}

new PageTwoViewModel();
