import { Module } from "@medusajs/framework/utils"
import { INDEXNOW } from "../../lib/config"
import IndexnowService from "./service"

export default Module(INDEXNOW, { service: IndexnowService })
