import { Router } from "express";
import { getPayment, getSession } from "../controllers/payment.controller.js";
import isVisitor from "../middlewares/isVisitor.js";

const paymentRouter = Router();

paymentRouter.post("/payment", isVisitor, getPayment);
paymentRouter.get("/session/:id", isVisitor, getSession);

export default paymentRouter;
