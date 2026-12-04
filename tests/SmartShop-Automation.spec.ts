import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage';

test.describe('Todo Application Tests', () => {

  let todoPage: TodoPage;

  // Runs before every test
  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.open();
  });

  test('Verify user can add a task', async () => {
    const taskName = 'Learn Playwright Automation';

    await todoPage.addTask(taskName);

    await expect(
      todoPage.todoItems.filter({ hasText: taskName })
    ).toBeVisible();
  });

  test.only('Verify user can add multiple tasks', async () => {
    const taskNames = ['Buy groceries', 'Finish homework', 'Go for a walk'];

    for (const taskName of taskNames) {
      await todoPage.addTask(taskName);
    }

    await expect(todoPage.todoItems).toHaveCount(taskNames.length);

    for (const taskName of taskNames) {
      await expect(
        todoPage.todoItems.filter({ hasText: taskName })
      ).toBeVisible();
    }
  });

  test('Verify empty task cannot be added', async () => {
    await todoPage.addTask('');

    await expect(todoPage.todoItems).toHaveCount(0);
  });

test.only('Verify user can complete a task', async () => {
  const taskName = 'Learn Playwright Locators';

  await todoPage.addTask(taskName);

  const taskRow = todoPage.todoItems.filter({
    hasText: taskName
  });

  const checkbox = taskRow.getByRole('checkbox');

  // Mark task as completed
  await checkbox.check();

  // Verify checkbox state
  await expect(checkbox).toBeChecked();

  // Verify completed task styling
  await expect(taskRow).toHaveClass(/completed/);
 });
 
});