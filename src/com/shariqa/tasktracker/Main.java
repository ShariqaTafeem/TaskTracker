package com.shariqa.tasktracker;

import java.util.List;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        DatabaseManager.initializeDatabase();
        TaskManager manager = new TaskManager();
        Scanner sc = new Scanner(System.in);
        int choice;

        do {
            System.out.println("\n=== Task Tracker ===");
            System.out.println("1. Add Task");
            System.out.println("2. View Tasks");
            System.out.println("3. Mark as Completed");
            System.out.println("0. Exit");
            System.out.print("Enter your choice: ");
            choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {
                case 1 -> {
                    System.out.print("Enter task title: ");
                    String title = sc.nextLine();
                    System.out.print("Enter description: ");
                    String desc = sc.nextLine();
                    manager.addTask(title, desc);
                }
                case 2 -> {
                    List<Task> tasks = manager.getAllTasks();
                    tasks.forEach(System.out::println);
                }
                case 3 -> {
                    System.out.print("Enter task ID to mark completed: ");
                    int id = sc.nextInt();
                    manager.markCompleted(id);
                }
                case 0 -> System.out.println( "Exiting...");
                default -> System.out.println("Invalid choice!");
            }
        } while (choice != 0);
    }
}
