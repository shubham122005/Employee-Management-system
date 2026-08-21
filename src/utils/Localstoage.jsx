const employee = [
    {
        id: 1,
        firstName: "Rahul",
        email: "employee1@gmail.com",
        password: "123",

        taskNumbers: {
            active: 2,
            newTask: 1,
            completed: 1,
            failed: 1,
            total: 4
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Design Login Page",
                taskDescription: "Create a responsive login page using HTML, CSS and React.",
                taskDate: "2026-08-20",
                category: "Design"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Create Navbar",
                taskDescription: "Build a responsive navigation bar for the application.",
                taskDate: "2026-08-21",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Setup React Project",
                taskDescription: "Initialize the React project and configure the required dependencies.",
                taskDate: "2026-08-18",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Fix Mobile Layout",
                taskDescription: "Fix the layout issues appearing on mobile devices.",
                taskDate: "2026-08-17",
                category: "Bug Fix"
            }
        ]
    },

    {
        id: 2,
        firstName: "Amit",
        email: "employee2@gmail.com",
        password: "123",

        taskNumbers: {
            active: 3,
            newTask: 2,
            completed: 1,
            failed: 1,
            total: 5
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Create Dashboard UI",
                taskDescription: "Design the main employee dashboard interface.",
                taskDate: "2026-08-20",
                category: "Design"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Add Task Cards",
                taskDescription: "Create reusable task cards for displaying employee tasks.",
                taskDate: "2026-08-21",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Create Header",
                taskDescription: "Build the header component with employee information.",
                taskDate: "2026-08-19",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Fix Dashboard Bug",
                taskDescription: "Investigate and fix the dashboard rendering issue.",
                taskDate: "2026-08-16",
                category: "Bug Fix"
            },
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Add Search Feature",
                taskDescription: "Add a search feature to find tasks quickly.",
                taskDate: "2026-08-22",
                category: "Feature"
            }
        ]
    },

    {
        id: 3,
        firstName: "Priya",
        email: "employee3@gmail.com",
        password: "123",

        taskNumbers: {
            active: 2,
            newTask: 1,
            completed: 1,
            failed: 0,
            total: 3
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Build Registration Form",
                taskDescription: "Create a registration form with validation.",
                taskDate: "2026-08-20",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Create Footer",
                taskDescription: "Create a reusable footer component for the application.",
                taskDate: "2026-08-18",
                category: "Development"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "API Integration",
                taskDescription: "Connect the frontend application with the backend API.",
                taskDate: "2026-08-23",
                category: "API"
            }
        ]
    },

    {
        id: 4,
        firstName: "Arjun",
        email: "employee4@gmail.com",
        password: "123",

        taskNumbers: {
            active: 3,
            newTask: 2,
            completed: 2,
            failed: 1,
            total: 6
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Create User Profile",
                taskDescription: "Build the user profile page with editable information.",
                taskDate: "2026-08-20",
                category: "Development"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Add Profile Image",
                taskDescription: "Allow users to upload and update their profile image.",
                taskDate: "2026-08-21",
                category: "Feature"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Create Profile UI",
                taskDescription: "Design the initial user profile interface.",
                taskDate: "2026-08-17",
                category: "Design"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Fix Profile Validation",
                taskDescription: "Fix validation issues in the profile form.",
                taskDate: "2026-08-15",
                category: "Bug Fix"
            },
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Add Password Change",
                taskDescription: "Implement a password change feature in the profile page.",
                taskDate: "2026-08-24",
                category: "Security"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Create Settings Page",
                taskDescription: "Build the basic settings page for users.",
                taskDate: "2026-08-19",
                category: "Development"
            }
        ]
    },

    {
        id: 5,
        firstName: "Neha",
        email: "employee5@gmail.com",
        password: "123",

        taskNumbers: {
            active: 4,
            newTask: 2,
            completed: 2,
            failed: 1,
            total: 7
        },

        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Create Task Form",
                taskDescription: "Build a form for admins to create new tasks.",
                taskDate: "2026-08-20",
                category: "Development"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Task Validation",
                taskDescription: "Add validation to the task creation form.",
                taskDate: "2026-08-21",
                category: "Validation"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Create Task List",
                taskDescription: "Display all assigned tasks in a task list.",
                taskDate: "2026-08-18",
                category: "Development"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Add Task Category",
                taskDescription: "Add categories such as Design, Development and Testing.",
                taskDate: "2026-08-17",
                category: "Feature"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Fix Task Filter",
                taskDescription: "Fix the filter functionality for task status.",
                taskDate: "2026-08-16",
                category: "Bug Fix"
            },
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Add Task Search",
                taskDescription: "Implement search functionality for employee tasks.",
                taskDate: "2026-08-22",
                category: "Feature"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Testing Dashboard",
                taskDescription: "Test the employee dashboard for UI and functional issues.",
                taskDate: "2026-08-23",
                category: "Testing"
            }
        ]
    }
];

const admin = [
    {
        id: 1,
        firstName: "Vikram",
        email: "admin@gmail.com",
        password: "123"
    }
];

export const setLocalStorage = () => {
    localStorage.setItem("Employee", JSON.stringify(employee))
    localStorage.setItem("Admin", JSON.stringify(admin))
}

export const getLocalStorage = () => {
    const employee = JSON.parse(localStorage.getItem("Employee"))
    const admin = JSON.parse(localStorage.getItem("Admin"))

    return { employee, admin }
}