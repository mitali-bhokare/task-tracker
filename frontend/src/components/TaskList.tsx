import { VStack, Text } from '@chakra-ui/react';
import { TaskItem, Task } from './TaskItem';

// Props interface for the TaskList component
interface TaskListProps {
  tasks: Task[];                                    // Array of tasks to display
  onDeleteTask: (taskId: number) => Promise<void>; // Callback function to handle task deletion
}

/**
 * TaskList Component
 * 
 * Renders a list of tasks or an empty state message.
 * Uses a vertical stack layout to display multiple TaskItem components.
 * Handles the empty state when no tasks are available.
 */
export const TaskList = ({ tasks, onDeleteTask }: TaskListProps) => {
  // Show empty state message when there are no tasks
  if (tasks.length === 0) {
    return (
      <Text color="gray.500" py={4}>
        No tasks yet. Add one above!
      </Text>
    );
  }

  // Render the list of tasks in a vertical stack
  return (
    <VStack gap={2} width="100%"> {/* Vertical layout with small gaps between items */}
      {/* Map over each task and render a TaskItem component */}
      {tasks.map(task => (
        <TaskItem 
          key={task.id}              // Unique key for React's reconciliation algorithm
          task={task}                // Pass the task object to the TaskItem
          onDeleteTask={onDeleteTask} // Pass the delete handler down to each TaskItem
        />
      ))}
    </VStack>
  );
};
