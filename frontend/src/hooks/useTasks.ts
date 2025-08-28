import { useState, useEffect } from 'react';
import axios from 'axios';
import { Task } from '../components/TaskItem';

// Base URL for the Django API - centralized for easy configuration
const API_BASE_URL = 'http://localhost:8000/api';

/**
 * useTasks Custom Hook
 * 
 * Encapsulates all task-related state management and API operations.
 * Provides a clean interface for components to interact with task data
 * without needing to handle API calls or state management directly.
 * 
 * @returns Object containing tasks, loading state, and operation functions
 */
export const useTasks = () => {
  // State to store the array of tasks
  const [tasks, setTasks] = useState<Task[]>([]);
  
  // Loading state to show feedback during API operations
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Fetch all tasks from the API
   * Makes a GET request to retrieve the current list of tasks
   * Updates the tasks state with the response data
   */
  const fetchTasks = async () => {
    try {
      // Make API request to get all tasks
      const res = await axios.get(`${API_BASE_URL}/tasks/`);
      
      // Update state with the fetched tasks
      setTasks(res.data);
    } catch (error) {
      // Log error for debugging - in production, you might want to show user feedback
      console.error('Error fetching tasks:', error);
    }
  };

  /**
   * Add a new task
   * Makes a POST request to create a new task with the given title
   * Refreshes the task list after successful creation
   * 
   * @param title - The title/description of the new task
   */
  const addTask = async (title: string) => {
    // Set loading state to true to show feedback to user
    setIsLoading(true);
    
    try {
      // Make API request to create new task
      await axios.post(`${API_BASE_URL}/tasks/create/`, { title });
      
      // Refresh the task list to include the new task
      await fetchTasks();
    } catch (error) {
      // Log error for debugging
      console.error('Error creating task:', error);
    } finally {
      // Always reset loading state, regardless of success or failure
      setIsLoading(false);
    }
  };

  /**
   * Delete a task by ID
   * Makes a DELETE request to remove the specified task
   * Refreshes the task list after successful deletion
   * 
   * @param taskId - The ID of the task to delete
   */
  const deleteTask = async (taskId: number) => {
    try {
      // Make API request to delete the specific task
      await axios.delete(`${API_BASE_URL}/tasks/delete/${taskId}/`);
      
      // Refresh the task list to remove the deleted task
      await fetchTasks();
    } catch (error) {
      // Log error for debugging
      console.error('Error deleting task:', error);
    }
  };

  // Effect hook to fetch tasks when the component mounts
  useEffect(() => {
    fetchTasks();
  }, []); // Empty dependency array means this runs once on mount

  // Return the hook's public interface
  return {
    tasks,                    // Current array of tasks
    isLoading,               // Loading state for UI feedback
    addTask,                 // Function to add a new task
    deleteTask,              // Function to delete a task
    refetchTasks: fetchTasks // Function to manually refresh tasks if needed
  };
};
