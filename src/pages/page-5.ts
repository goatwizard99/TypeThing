import { renderContext, type SharedContext } from "./page-template.js";

export default function createPage5ViewModel(container: HTMLElement, context: SharedContext): void {
  renderContext(container, context, "Page 5");
}
