import { Router } from "express";
import { ejecutarPublic } from "../controlers/public.js";
import { ejecutarKeys } from "../controlers/keys.js";
import { ejecutarTimeshift } from "../controlers/timeshift.js";
import { ejecutarFirewall } from "../controlers/firewall.js";

const router = Router()

router.get("/timeshift", ejecutarTimeshift)
router.get("/firewall", ejecutarFirewall)
router.get("/keys", ejecutarKeys)
router.get("/public", ejecutarPublic)


export default router