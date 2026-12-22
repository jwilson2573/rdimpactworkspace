import { Router, type IRouter } from "express";
import healthRouter from "./health";
import kpiRouter from "./kpi";

const router: IRouter = Router();

router.use(healthRouter);
router.use(kpiRouter);

export default router;
