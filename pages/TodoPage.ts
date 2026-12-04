import { Page, Locator } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly taskInput: Locator;
  readonly todoItems: Locator;

  constructor(page: Page) {
    this.page = page;
    this.taskInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.locator('.todo-list li');
  }

  async open() {
    await this.page.goto('https://demo.playwright.dev/todomvc');
  }

  async addTask(taskName: string) {
    await this.taskInput.fill(taskName);
    await this.taskInput.press('Enter');
  }
}