import { Router, Request, Response, NextFunction, json } from "express";

const router = Router();

const tasks = ["Review TypeScript", "Review React"];

function checkTask (req: Request, res: Response, next: NextFunction){
    const {name} = req.body;

    if(!name){
        return res.status(400).json({message: "Invalid name. Please provide a task name."})
    };
    return next();
};

function checkIndexTask (req: Request, res: Response, next: NextFunction){
   const task = tasks[Number(req.params.index)];

   if(!task){
    return res.status(404).json({message: "Task not found!"})
   }
   return next();
};

router.get("/tasks", (req: Request, res: Response)=>{
    return res.status(200).json({
        data: tasks,
    })
});

router.get("/tasks/:index", checkIndexTask, (req: Request, res: Response)=>{
    const index = req.params.index;
    
    return res.status(200).json({
        data: tasks[Number(index)],
    });
});

router.post("/tasks", checkTask, (req: Request, res: Response)=>{
    const {name} = req.body;
    tasks.push(name);

    return res.status(201).json({
        message: "Task created successfully.",
        data: tasks,
    });
});

router.put("/tasks/:index", checkTask, (req: Request, res: Response)=>{
    const {index} = req.params;
    const {name} = req.body;
    tasks[Number(index)] = name;

    return res.status(200).json({
        message: "Task updated successfully.",
        data: tasks,
    });
});

router.delete("/tasks/:index", checkIndexTask, (req: Request, res: Response)=>{
    const {index} = req.params;
    tasks.splice(Number(index), 1);
    res.status(200).json({
        message: "Task deleted successfully",
    });
});

export {router};