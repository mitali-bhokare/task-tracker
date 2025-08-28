import { HStack, Text, Button } from '@chakra-ui/react';

// Define the Task interface that will be shared across components
export interface Task {
  id: number;    // Unique identifier for the task
  title: string; // The task description/title
}

// Props interface for the TaskItem component
interface TaskItemProps {
  task: Task;                                        // The task object to display
  onDeleteTask: (taskId: number) => Promise<void>;  // Callback function to handle task deletion
}

/**
 * TaskItem Component
 * 
 * Renders an individual task with its title and a delete button.
 * Uses a horizontal stack layout with the title on the left and delete button on the right.
 */
export const TaskItem = ({ task, onDeleteTask }: TaskItemProps) => {
  // Handle the delete action by calling the parent's delete function with the task ID
  const handleDelete = () => {
    onDeleteTask(task.id);
  };

  return (
    <HStack 
      width="100%"           // Take full width of parent container
      p={3}                  // Add padding for visual spacing
      borderWidth="1px"      // Add a subtle border
      borderColor="gray.200" // Light gray border color
      borderRadius="md"      // Medium border radius for rounded corners
      bg="gray.50"           // Light gray background for contrast
      justifyContent="space-between" // Push title left and button right
    >
      {/* Task title text - flex="1" makes it take up remaining space */}
      <Text flex="1" fontSize="sm">
        {task.title}
      </Text>
      
      {/* Delete button with red color scheme and ghost variant for subtle appearance */}
      <Button
        size="sm"              
        colorScheme="red"     
        variant="ghost"        
        onClick={handleDelete} 
        aria-label={`Delete task: ${task.title}`} // Accessibility label for screen readers
      >
        ✕ {/* Unicode cross/X symbol for delete */}
      </Button>
    </HStack>
  );
};
