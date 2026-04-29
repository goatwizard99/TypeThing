export function renderContext(container, context, pageLabel) {
    const idElement = container.querySelector("[data-id]");
    const nameElement = container.querySelector("[data-name]");
    const dateElement = container.querySelector("[data-date]");
    const noteElement = container.querySelector("[data-note]");
    idElement.textContent = String(context.id);
    nameElement.textContent = context.name;
    dateElement.textContent = context.date;
    noteElement.textContent = `You are viewing ${pageLabel} with shared values from the main shell.`;
}
