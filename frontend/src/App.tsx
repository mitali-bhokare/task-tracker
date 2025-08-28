import { 
  ChakraProvider, 
  Box, 
  Heading, 
  VStack, 
  createSystem, 
  defaultConfig 
} from '@chakra-ui/react';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { useTasks } from './hooks/useTasks';

/**
 * Main App Component
 * 
 * The root component of the task tracker application.
 * Provides the overall layout and integrates all the modular components.
 * Uses Chakra UI for styling and the custom useTasks hook for state management.
 */
function App() {
  // Use the custom hook to get task data and operations
  // This centralizes all task-related logic and API calls
  const { tasks, isLoading, addTask, deleteTask } = useTasks();

  // Create Chakra UI system with default configuration
  // This provides theming and styling context for all child components
  const system = createSystem(defaultConfig);

  return (
    // ChakraProvider gives all child components access to the Chakra UI theme and system
    <ChakraProvider value={system}>
      {/* Main container with centered layout and card-like appearance */}
      <Box 
        maxW="md"         // Maximum width of medium size (responsive)
        mx="auto"         // Center horizontally with auto margins
        mt={10}           // Top margin for spacing from top of viewport
        p={4}             // Padding for inner spacing
        borderWidth={1}   // Subtle border around the container
        borderRadius="md" // Medium border radius for rounded corners
      >
        {/* App title */}
        <Heading size="md" mb={4}>
          Task Tracker
        </Heading>
        
        {/* Main content area with vertical layout */}
        <VStack gap={3}> {/* Vertical stack with consistent spacing between items */}
          {/* Task creation form */}
          <TaskForm 
            onAddTask={addTask}    // Pass the addTask function from the hook
            isLoading={isLoading}  // Pass loading state for UI feedback
          />
          
          {/* Task list display */}
          <TaskList 
            tasks={tasks}              // Pass the tasks array from the hook
            onDeleteTask={deleteTask}  // Pass the deleteTask function from the hook
          />
        </VStack>
      </Box>
    </ChakraProvider>
  );
}

export default App;