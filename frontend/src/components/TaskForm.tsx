import { useState } from 'react';
import { Input, Button, HStack } from '@chakra-ui/react';

// Props interface for the TaskForm component
interface TaskFormProps {
  onAddTask: (title: string) => Promise<void>; // Callback function to handle task creation
  isLoading: boolean;                          // Loading state to show feedback during task creation
}

/**
 * TaskForm Component
 * 
 * Provides a form interface for adding new tasks.
 * Contains an input field and submit button in a horizontal layout.
 * Handles local state for the input value and form submission.
 */
export const TaskForm = ({ onAddTask, isLoading }: TaskFormProps) => {
  // Local state to manage the input field value
  const [title, setTitle] = useState('');

  /**
   * Handle form submission
   * Validates that the title is not empty, calls the parent's add function,
   * and clears the input field on success
   */
  const handleSubmit = async () => {
    // Don't submit if the title is empty or just whitespace
    if (!title.trim()) return;
    
    // Call the parent's add task function and wait for completion
    await onAddTask(title);
    
    // Clear the input field after successful submission
    setTitle('');
  };

  /**
   * Handle Enter key press in the input field
   * Allows users to submit the form by pressing Enter instead of clicking the button
   */
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <HStack width="100%"> {/* Full width horizontal layout */}
      {/* Task title input field */}
      <Input 
        placeholder="New task"           // Placeholder text to guide user input
        value={title}                    // Controlled input - value comes from state
        onChange={e => setTitle(e.target.value)} // Update state when user types
        onKeyPress={handleKeyPress}     // Handle Enter key for form submission
      />
      
      {/* Submit button */}
      <Button 
        onClick={handleSubmit}          // Handle click to submit form
        colorScheme="blue"              // Blue color scheme for primary action
        loading={isLoading}             // Show loading spinner when task is being created
        disabled={!title.trim()}        // Disable button if input is empty
      >
        Add Task
      </Button>
    </HStack>
  );
};
