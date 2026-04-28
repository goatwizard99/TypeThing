import { ViewModelBridge } from "./shared.js";

class PageOneViewModel {
  outgoingInput = document.getElementById("messageToPageTwo");
  latestReply = document.getElementById("latestReply");
  sendButton = document.getElementById("sendToPageTwo");

  constructor() {
    this.render();
    this.sendButton.addEventListener("click", () => this.send());
  }

  render() {
    this.latestReply.textContent = ViewModelBridge.readForPageOne();
  }

  send() {
    ViewModelBridge.sendFromPageOne(this.outgoingInput.value.trim() || "Hello from Page 1");
    window.location.href = "second.html";
  }
}

new PageOneViewModel();
