import express, { Request, Response } from "express";
const app = express()
import cors from "cors"
import { router } from "./app/routes";
import notFound from "./app/middlewares/notFound";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
app.use(express.json())
app.use(cors())


app.use("/api/v1", router)

app.get("/", (req: Request, res: Response) => {
    res.status(200).json({
        message: "Welcome to Tour Management System Backed"
    })
})
app.use(globalErrorHandler)
app.use(notFound)
export default app