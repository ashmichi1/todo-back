import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TaskController {
    private readonly taskService;
    constructor(taskService: TaskService);
    create(createTaskDto: CreateTaskDto): Promise<{
        text: string;
        author: string | null;
        completed: boolean;
        createdAt: Date;
        id: number;
    }>;
    findAll(): Promise<{
        text: string;
        author: string | null;
        completed: boolean;
        createdAt: Date;
        id: number;
    }[]>;
    findOne(id: string): Promise<{
        text: string;
        author: string | null;
        completed: boolean;
        createdAt: Date;
        id: number;
    } | null>;
    update(id: string, updateTaskDto: UpdateTaskDto): Promise<{
        text: string;
        author: string | null;
        completed: boolean;
        createdAt: Date;
        id: number;
    }>;
    remove(id: string): Promise<{
        text: string;
        author: string | null;
        completed: boolean;
        createdAt: Date;
        id: number;
    }>;
}
