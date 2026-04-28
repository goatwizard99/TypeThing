import { ViewModelBridge } from "./shared.js";

class PageOneViewModel {
  private readonly outgoingInput = document.getElementById("messageToPageTwo") as HTMLInputElement;
  private readonly latestReply = document.getElementById("latestReply") as HTMLElement;
  private readonly sendButton = document.getElementById("sendToPageTwo") as HTMLButtonElement;

  constructor() {
    this.render();
    this.sendButton.addEventListener("click", () => this.send());
  }

  private render(): void {
    this.latestReply.textContent = ViewModelBridge.readForPageOne();
  }

  private send(): void {
    ViewModelBridge.sendFromPageOne(this.outgoingInput.value.trim() || "Hello from Page 1");
    window.location.href = "second.html";
  }
}

new PageOneViewModel();
