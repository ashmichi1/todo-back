import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { PrismaService } from 'src/prisma/prisma.service';
export declare class TaskService {
    private readonly prismaService;
    constructor(prismaService: PrismaService);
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
    findOne(id: number): Promise<{
        text: string;
        author: string | null;
        completed: boolean;
        createdAt: Date;
        id: number;
    } | null>;
    update(id: number, updateTaskDto: UpdateTaskDto): Promise<{
        text: string;
        author: string | null;
        completed: boolean;
        createdAt: Date;
        id: number;
    }>;
    remove(id: number): Promise<{
        text: string;
        author: string | null;
        completed: boolean;
        createdAt: Date;
        id: number;
    }>;
}
