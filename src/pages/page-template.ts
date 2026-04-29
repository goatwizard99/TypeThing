export type SharedContext = {
  id: number;
  name: string;
  date: string;
};

export function renderContext(container: HTMLElement, context: SharedContext, pageLabel: string): void {
  const idElement = container.querySelector("[data-id]") as HTMLElement;
  const nameElement = container.querySelector("[data-name]") as HTMLElement;
  const dateElement = container.querySelector("[data-date]") as HTMLElement;
  const noteElement = container.querySelector("[data-note]") as HTMLElement;

  idElement.textContent = String(context.id);
  nameElement.textContent = context.name;
  dateElement.textContent = context.date;
  noteElement.textContent = `You are viewing ${pageLabel} with shared values from the main shell.`;
}
